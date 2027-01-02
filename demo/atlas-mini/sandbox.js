// Each tab owns its own session. Telegram identity is neither requested nor persisted.
(() => {
  'use strict';
  const seed = window.ATLAS_SEED;
  const prefix = 'atlas-demo-v1:';
  // Telegram Web may partition or block persistent storage. Never identify the user.
  const storage = (() => {
    try {
      const store=window.sessionStorage;
      store.setItem(prefix+'probe','1'); store.removeItem(prefix+'probe');
      return store;
    } catch {
      const map=new Map();
      return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k),volatile:true};
    }
  })();
  const paid = ['paid', 'ready', 'done'];
  const released = ['canceled', 'refunded'];
  const localImage = /^(?:\.\/|\/)?(?:img\/[\w-]+\.(?:jpe?g|png|webp|avif)|mark\.svg)$/i;

  function check(ok, message, status = 400) {
    if (!ok) throw Object.assign(new Error(message), {status});
  }
  function shopName(value) {
    check(typeof value === 'string' && Object.hasOwn(seed, value), 'Витрина не найдена.', 404);
    return value;
  }
  const stateKey = shop => prefix + 'state:' + shopName(shop);
  const cartKey = shop => prefix + 'cart:' + shopName(shop);
  const attemptKey = shop => prefix + 'attempt:' + shopName(shop);

  function reset(shop) {
    for (const id of shop === undefined ? Object.keys(seed) : [shopName(shop)]) {
      storage.removeItem(stateKey(id));
      storage.removeItem(cartKey(id));
      storage.removeItem(attemptKey(id));
    }
  }

  function read(shop) {
    const raw = storage.getItem(stateKey(shop));
    if (raw === null) {
      const products = seed[shop].map(p => ({active: true, ...p, options: [...(p.options || [])]}));
      return {products, favorites: [], orders: []};
    }
    try {
      const db = JSON.parse(raw);
      if ([db.products, db.favorites, db.orders].every(Array.isArray) &&
          db.orders.every(r => r.order.shop === shop && /^[A-F0-9]{10}$/.test(r.order.id))) return db;
    } catch { /* The reset control can remove a damaged local copy. */ }
    check(false, 'Данные витрины повреждены. Сбросьте демо.', 409);
  }

  function save(shop, db) {
    try {
      storage.setItem(stateKey(shop), JSON.stringify(db));
    } catch {
      check(false, 'Не удалось сохранить изменения. Проверьте свободное место в браузере.', 507);
    }
  }

  function field(value = '', max, required = false) {
    check(typeof value === 'string' && value.length <= max && !value.includes('\0'), 'Проверьте текстовое поле.');
    check(!required || value.trim(), 'Заполните обязательные поля.');
    return value.trim();
  }
  function integer(value, min, max) {
    check(Number.isInteger(value) && min <= value && value <= max,
      'Введите целое число от ' + min + ' до ' + max + '.');
    return value;
  }
  function newId() {
    const bytes = window.crypto.getRandomValues(new Uint8Array(5));
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  function editProduct(db, data, remove) {
    const id = field(data.id, 100, remove);
    const index = db.products.findIndex(p => p.id === id);
    check(!id || index !== -1, 'Товар не найден.', 404);
    if (remove) {
      const inUse = db.orders.some(({order}) =>
        !released.includes(order.status) && order.items.some(line => line.id === id));
      check(!inUse, 'Позиция есть в заказах. Её можно скрыть с витрины.', 409);
      db.products.splice(index, 1);
      db.favorites = db.favorites.filter(item => item !== id);
      return {deleted: id};
    }
    const p = {options: [], active: true, ...db.products[index], ...data};
    const image = field(p.image, 1024);
    check(!image || localImage.test(image), 'Укажите локальное фото из папки img или оставьте поле пустым.');
    check(typeof p.active === 'boolean', 'Проверьте видимость товара.');
    check(Array.isArray(p.options) && p.options.length <= 50, 'Допустимо до 50 вариантов.');
    const product = {
      id: id || 'p' + newId(), name: field(p.name, 150, true),
      category: field(p.category, 80) || 'Прочее', description: field(p.description, 3000),
      stock: integer(p.stock, 0, 1000000), price: integer(p.price, 1, 100000000),
      image, active: p.active, options: [...new Set(p.options.map(s => field(s, 100, true)))]
    };
    if (id) db.products[index] = product;
    else db.products.push(product);
    return {product};
  }

  function favorite(db, id) {
    check(db.products.some(p => p.id === id && p.active), 'Товар не найден.', 404);
    const index = db.favorites.indexOf(id);
    if (index < 0) db.favorites.push(id);
    else db.favorites.splice(index, 1);
    return {favorites: db.favorites};
  }

  const slotTime = slot => Date.parse(slot.replace(' ', 'T') + ':00+03:00');
  function reserve(db, shop, data, now) {
    const key = field(data.key, 128, true);
    const salon = shop === 'salon';
    const delivery = field(data.delivery, 12, true);
    const slot = field(data.slot, 16, salon);
    const promo = field(data.promo, 40).toUpperCase();
    check(Array.isArray(data.items) && data.items.length >= 1 && data.items.length <= 100,
      'Добавьте в корзину от 1 до 100 позиций.');
    const items = data.items.map(item => ({
      id: field(item?.id, 100, true), qty: integer(item?.qty, 1, 100), option: field(item?.option, 100)
    }));
    // Keep only the normalized purchase details. Never cache form contacts or free text.
    const signature = JSON.stringify({delivery, slot, promo, items});
    const existing = db.orders.find(row => row.key === key);
    if (existing) {
      check(existing.signature === signature, 'Ключ уже использован для другого заказа.', 409);
      return {order: existing.order};
    }
    check(salon ? delivery === 'visit' : ['pickup', 'courier'].includes(delivery), 'Выберите способ получения.');
    check(!promo || promo === 'ATLAS10', 'Промокод не найден.');
    if (slot) {
      const when = slotTime(slot);
      check(/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(slot) && when > now && when <= now + 180 * 86400000 &&
        new Date(when + 10800000).toISOString().slice(0, 16).replace('T', ' ') === slot,
      'Выберите будущее время по Москве в пределах 180 дней.');
    }
    if (salon) {
      check(!data.master_id && / 1\d:00$/.test(slot), 'Выберите целый час с 10 до 19.');
      check(items.length === 1 && items[0].qty === 1, 'На одно время можно выбрать только одну услугу.');
      check(!db.orders.some(({order}) => order.slot === slot && !released.includes(order.status)),
        'Это время уже занято. Выберите другое.', 409);
    }

    // All changes are staged on a fresh copy. A failed line discards the whole reservation.
    for (const line of items) {
      const product = db.products.find(p => p.id === line.id && p.active);
      check(product, 'Позиция недоступна.', 409);
      check(product.options.length ? product.options.includes(line.option) : !line.option,
        'Выберите доступный вариант товара.');
      check(line.qty <= product.stock, 'Недостаточно в наличии. ' + product.name, 409);
      product.stock -= line.qty;
      line.price = product.price;
      line.name = product.name;
    }
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = promo ? Math.round(subtotal / 10) : 0;
    const shipping = delivery === 'courier' ? 350 : 0;
    const order = {
      id: newId(), shop, items, mode: 'demo', status: 'pending', refund_pending: false,
      created: new Date(now).toISOString(), expires: new Date(now + 900000).toISOString(),
      name: 'Гость', phone: 'Демо', address: shipping ? 'Демо-адрес' : '', comment: '',
      delivery, slot, promo, shipping, subtotal, discount, total: subtotal - discount + shipping
    };
    db.orders.unshift({key, signature, order});
    return {order};
  }

  function changeStatus(db, order, action) {
    const status = order.status;
    let next;
    switch (action) {
      case 'pay':
        check(status === 'pending' || paid.includes(status), 'Заказ уже закрыт.', 409);
        next = status === 'pending' ? 'paid' : status;
        break;
      case 'cancel':
        check(['pending', 'canceled'].includes(status), 'Можно отменить только неоплаченный заказ.', 409);
        next = 'canceled';
        break;
      case 'refund':
        check(paid.includes(status) || status === 'refunded', 'Возврат возможен после оплаты.', 409);
        next = 'refunded';
        break;
      case 'ready':
      case 'done':
        check(status === action || status === (action === 'ready' ? 'paid' : 'ready'),
          'Недопустимый переход статуса.', 409);
        next = action;
        break;
      case 'check': return {order};
      default: check(false, 'Неизвестная операция.');
    }
    if (next !== status && released.includes(next)) {
      for (const item of order.items) db.products.find(p => p.id === item.id).stock += item.qty;
    }
    order.status = next;
    return {order};
  }

  function state(db, shop, admin, now) {
    const products = db.products.filter(p => admin || p.active);
    for (const p of products) if (!localImage.test(p.image)) p.image = '';
    const orders = db.orders.map(row => row.order);
    const busy_slots = shop === 'salon' ? orders.filter(o =>
      !released.includes(o.status) && slotTime(o.slot) >= now).map(o => o.slot).sort() : [];
    const result = {products, orders, favorites: db.favorites, busy_slots, admin, mode: 'demo'};
    if (admin) {
      const sales = orders.filter(o => paid.includes(o.status));
      const revenue = sales.reduce((sum, o) => sum + o.total, 0);
      result.analytics = {
        orders: orders.length, paid: sales.length, revenue,
        average: sales.length ? Math.round(revenue / sales.length) : 0,
        products: products.length, low_stock: products.filter(p => p.stock < 5).length
      };
      for (const status of ['pending', 'refunded', 'canceled', 'ready', 'done']) {
        result.analytics[status] = orders.filter(o => o.status === status).length;
      }
    }
    return result;
  }

  async function api(url, data = {}) {
    check(data && typeof data === 'object' && !Array.isArray(data), 'Проверьте данные запроса.');
    const [path, query] = url.split('?');
    const action = /^orders\/([A-F0-9]{10})\/action$/.exec(path);
    const current = new URLSearchParams(window.location.search).get('shop');
    const shop = shopName(new URLSearchParams(query).get('shop') ?? data.shop ??
      (Object.hasOwn(seed, current) ? current : 'tech'));
    function run() {
      const db = read(shop);
      const now = Date.now();
      const expired = db.orders.filter(({order}) =>
        order.status === 'pending' && Date.parse(order.expires) <= now);
      if (expired.length) {
        for (const row of expired) changeStatus(db, row.order, 'cancel');
        save(shop, db); // Expiration survives a rejected late payment.
      }
      let result;
      if (path === 'state' || path === 'admin') return state(db, shop, path === 'admin', now);
      if (path === 'favorite') result = favorite(db, data.id);
      else if (path === 'orders') result = reserve(db, shop, data, now);
      else if (path === 'admin/product' || path === 'admin/product/delete') {
        result = editProduct(db, data, path.endsWith('/delete'));
      } else if (action) {
        const row = db.orders.find(row => row.order.id === action[1]);
        check(row, 'Заказ не найден.', 404);
        result = changeStatus(db, row.order, data.action);
      } else check(false, 'Страница не найдена.', 404);
      save(shop, db);
      return result;
    }
    return run();
  }

  window.atlasDemo = {api, reset, cartKey, attemptKey, storage};
})();
