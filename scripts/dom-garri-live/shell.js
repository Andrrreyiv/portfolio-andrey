// Trusted, local source code bundled at build time. No HTML fetch or eval.
(() => {
  "use strict";
  const host = document.getElementById("dom-garri-live");
  if (!host || host.shadowRoot || !host.attachShadow) return;
  const fonts = document.createElement("style");
  fonts.textContent = /*FONT*/ + "\nhtml:has(#dom-garri-live[data-dg-modal]){overflow:hidden}";
  host.append(fonts);
  const root = host.attachShadow({mode: "open"});
  const styles = document.createElement("style");
  styles.textContent = /*CSS*/;
  root.innerHTML = /*HTML*/;
  root.prepend(styles);
  const page = root.querySelector(".dg-page");
  const body = page.firstElementChild;
  const syncDialog = () => host.toggleAttribute("data-dg-modal", !!root.querySelector("dialog[open]"));
  new MutationObserver(syncDialog).observe(page, {subtree: true, attributeFilter: ["open"]});

  // Keep the source scripts intact. Delegate UI events to this root, but keep
  // native browser events, element creation and visibility on the document.
  const nativeEvents = new Set(["visibilitychange", "DOMContentLoaded", "readystatechange",
    "fullscreenchange", "selectionchange", "scroll", "scrollend", "pointerlockchange"]);
  const locals = {
    body, documentElement: page,
    get activeElement() { return root.activeElement; },
    getElementById: id => root.getElementById(id),
    querySelector: sel => sel === "body" ? body : (sel === "html" || sel === ":root") ? page : root.querySelector(sel),
    querySelectorAll: sel => root.querySelectorAll(sel),
    dispatchEvent: event => root.dispatchEvent(event),
    addEventListener(type, ...args) {
      (nativeEvents.has(type) ? document : root).addEventListener(type, ...args);
    },
    removeEventListener(type, ...args) {
      (nativeEvents.has(type) ? document : root).removeEventListener(type, ...args);
    }
  };
  const scopedDocument = new Proxy(document, {
    get(doc, key) {
      if (Object.prototype.hasOwnProperty.call(locals, key)) return locals[key];
      const value = Reflect.get(doc, key, doc);
      return typeof value === "function" ? value.bind(doc) : value;
    }
  });
  (function (document) {
    /*JS*/
  })(scopedDocument);
  syncDialog();

  // Native fragment navigation does not find IDs inside a shadow tree.
  function anchor(hash, scroll) {
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { id = hash.slice(1); }
    const target = id && root.getElementById(id);
    root.querySelector("[data-dg-target]")?.removeAttribute("data-dg-target");
    if (!target) return;
    target.setAttribute("data-dg-target", "");
    if (scroll) {
      if (target.hasAttribute("tabindex")) target.focus({preventScroll: true});
      target.scrollIntoView({behavior: "instant"});
    }
  }
  window.addEventListener("hashchange", () => anchor(location.hash, true));
  root.addEventListener("click", event => {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download")) return;
    if (event.defaultPrevented) anchor(location.hash, false);
    else if (link.hash === location.hash) anchor(link.hash, true);
  });
  if (location.hash) requestAnimationFrame(() => anchor(location.hash, true));
  host.dataset.dgReady = "true";
})();
