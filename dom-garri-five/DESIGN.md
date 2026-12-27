---
name: Мир Гарри
description: Пять площадок и сценариев посещения с общей навигацией, фотографиями, расчётом стоимости и настройкой размера текста.
colors:
  night: "#070F1C"
  menu-surface: "#0D1926"
  screen: "#050910"
  field: "#0B1524"
  ivory: "#FFF5E3"
  copy: "#E1D8CD"
  muted: "#D5C9B9"
  gold: "#FFDF97"
  action-ink: "#28180E"
  control-stroke: "#B19768"
  ornament: "#E4C18557"
  thread-strong: "#E7D6A177"
  inactive: "#AA9D89"
  paper-stroke: "#78593E"
  frame: "#F1D395"
  selected: "#F9D99B"
  paper: "#FBE9C0"
  ink: "#6E2418"
  event-wine: "#472027"
  event-shade: "#311925"
  event-rule: "#E8BA72"
  museum-plum: "#472340"
  museum-shade: "#311E34"
  museum-plaque: "#2E1F37"
  museum-accent: "#FFDFB6"
  museum-gilt: "#F5DC9B"
  museum-paper: "#F8EACA"
  museum-ink: "#472454"
  museum-overlay: "#100F1AD6"
  cafe-tasting: "#15221F"
  cafe-oak: "#432418"
  cafe-shade: "#371C18"
  cafe-accent: "#FFCE93"
  cafe-wax: "#691D27"
  cafe-label: "#FFE8B8"
  cafe-note: "#F8D7AF"
  cafe-brass: "#C9AB72"
  cafe-board: "#48251D"
  quest-blue: "#192E4A"
  quest-shade: "#122945"
  quest-accent: "#BDDFF9"
  dungeon-emblem: "#DFD3B2"
  dungeon-jade: "#143A33"
  dungeon-shade: "#0C302E"
  dungeon-accent: "#A6E5C4"
  dungeon-light: "#A7FFDE"
  dungeon-paper: "#EEE9C9"
  dungeon-ink: "#0E473A"
  # Металл, бумага и подсветка декоративных деталей
  black: "#000000"
  white: "#FFFFFF"
  focus-on-paper: "#15568E"
  paper-copy: "#3C2920"
  paper-rule: "#72513380"
  paper-link: "#592511"
  paper-underline: "#59251177"
  paper-focus: "#571E06"
  ticket-focus: "#602D19"
  gilt-shadow: "#D9A85D"
  gilt-reflection: "#FFE1A0"
  gilt-light: "#FFEAAF"
  gilt-edge: "#E0AD5D"
  button-face: "#FFE4A8"
  button-engraving: "#56350D88"
  button-glint: "#FFF5D38C"
  compass-ring: "#FFDC8A70"
  selected-wash: "#E6A95920"
  inscription: "#FFF4B7"
  photo-glint: "#FFF5CD45"
  nav-tile: "#1A2131"
  # Сцены сохраняют цвета материалов и освещения на фотографиях
  event-album: "#201C21"
  event-bronze: "#6E4227"
  event-antique: "#603615"
  event-patina: "#6B472B"
  event-seal: "#812B22"
  event-tab: "#CA81303B"
  event-recap: "#3B2330"
  event-recap-shade: "#211B2A"
  event-letter: "#562236"
  event-letter-shade: "#241320"
  event-embossing: "#723C353B"
  museum-spotlight: "#5A3440"
  museum-velvet: "#211827"
  museum-haze: "#17172755"
  museum-bronze: "#59402E"
  museum-display: "#261727"
  cafe-copper: "#603327"
  cafe-ribbon: "#55222A"
  cafe-seal-hover: "#892633"
  cafe-tea: "#DB932C"
  cafe-coffee: "#945232"
  cafe-metal: "#DFA969AD"
  cafe-spell: "#382D1A"
  mug-contact: "#120501EE"
  mug-shadow: "#220901C4"
  mug-penumbra: "#28100277"
  mug-rim: "#190C04B8"
  mug-flash: "#FFC76097"
  mug-reflection: "#EE92312E"
  mug-spark: "#FFFBD2"
  quest-level-dim: "#68798D"
  quest-level-lit: "#FFC96F"
  quest-order-hover: "#FFF0C8"
  dungeon-haze: "#041613B3"
  dungeon-glaze: "#03161139"
  dungeon-vignette: "#0B201FBE"
  dungeon-gate: "#0D2923"
  dungeon-gate-shade: "#071C1F"
  dungeon-medal: "#0A2320"
  dungeon-album: "#102A25"
  dungeon-wall: "#102D25"
  dungeon-window: "#082525"
  dungeon-mist: "#A1FFEF"
  dungeon-stamp: "#7F2E21"
  dungeon-lab: "#061B19"
  dungeon-lab-shade: "#021D19B0"
  dungeon-tools: "#031711"
  dungeon-lens: "#80F3C27A"
  dungeon-reflection: "#168A6040"
  dungeon-refraction: "#11754E3B"
  dungeon-glass-light: "#9EE3B828"
  dungeon-glass: "#167261"
  dungeon-bubble: "#33745F"
typography:
  brand:
    fontFamily: "MGHouse, serif"
  display:
    fontFamily: "MGManor, Georgia, serif"
  text:
    fontFamily: "MGManrope, sans-serif"
    fontSize: "clamp(15px, 1.08vw, 18px)"
    lineHeight: 1.55
  label:
    fontFamily: "MGInk, cursive"
rounded:
  square: "0px"
  detail: "4px"
  arch-base: "8px"
  reader: "10px"
  effect-toggle: "26px"
  circle: "50%"
---

# Мир Гарри

Эти правила действуют только для пяти страниц в `dom-garri-five`. Основу составляют тёмно-синий фон, светлый текст и золото для активных элементов. Основные переменные заданы в `assets/site.css` на `#mg5`.

| Раздел | Акцент | Форма галереи |
| --- | --- | --- |
| Праздники | Винный и золотой | Прямая рамка |
| Музей | Сливовый и тёплое золото | Высокая арка |
| Кофейня | Дуб, медь и сургуч | Два противоположных скругления |
| Квесты | Чернильный и голубой | Два срезанных угла |
| Подземелье | Изумрудный и мятный | Асимметричный свод |

## Управление

- Тонкие полупрозрачные линии разделяют содержание. Границы полей и кнопок на тёмном фоне выделены более контрастной латунной линией.
- На светлой заливке кнопки текст и пиктограмма темнеют вместе. Клавиатурный фокус у кнопок со срезанными углами проходит внутри контура.
- Малые углы рамок и флажков имеют радиус 4 px. Кнопки для просмотра фотографий остаются круглыми. Внутренний контур фотографии повторяет внешнюю форму.
- При проверке открывайте галерею, меняйте площадку, размер текста и состояние флажков. Проверяйте возможность поставить анимацию на паузу и режим уменьшенного движения.
