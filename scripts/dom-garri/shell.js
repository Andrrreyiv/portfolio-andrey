// Trusted, local source code bundled at build time. No HTML fetch or dynamic script execution.
(() => {
  "use strict";
  const dgHost = document.getElementById("dom-garri-preview");
  if (!dgHost || dgHost.shadowRoot || !dgHost.attachShadow) return;
  const dgCSS = document.createElement("style");
  dgCSS.textContent = /*FONT*/ + "\nhtml:has(#dom-garri-preview[data-dg-modal]){overflow:hidden}";
  dgHost.append(dgCSS);
  const dgRoot = dgHost.attachShadow({mode: "open"});
  const dgStyle = document.createElement("style");
  dgStyle.textContent = /*CSS*/;
  dgRoot.innerHTML = /*HTML*/;
  dgRoot.prepend(dgStyle);
  const dgPage = dgRoot.querySelector(".dg-page");
  const dgSyncDialog = () => dgHost.toggleAttribute("data-dg-modal", !!dgRoot.querySelector("dialog[open]"));
  new MutationObserver(dgSyncDialog).observe(dgPage, {subtree: true, attributeFilter: ["open"]});
  const dgAnchor = (scroll, hash = location.hash) => {
    dgRoot.querySelector("[data-dg-target]")?.removeAttribute("data-dg-target");
    const target = dgRoot.getElementById(hash.slice(1));
    if (!target || !target.hasAttribute("tabindex")) return;
    target.setAttribute("data-dg-target", "");
    if (scroll) {
      target.focus({preventScroll: true});
      target.scrollIntoView({behavior: "instant"});
    }
  };
  window.addEventListener("hashchange", () => dgAnchor(true));
  dgRoot.addEventListener("click", e => {
    if (e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (link) dgAnchor(false, link.hash);
  });
  /*JS*/
  if (location.hash) requestAnimationFrame(() => dgAnchor(true));
  dgHost.dataset.dgReady = "true";
})();
