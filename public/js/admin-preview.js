(() => {
  const selector = "[data-admin-text],[data-admin-image]";
  document.documentElement.classList.add("portfolio-admin-preview");
  const style = document.createElement("style");
  style.textContent = `
    .portfolio-admin-preview :is([data-admin-text],[data-admin-image]):hover {
      outline: 2px dashed #3766ff !important; outline-offset: 2px; cursor: crosshair !important;
    }
    .portfolio-admin-preview .portfolio-preview-active {
      outline: 3px solid #3766ff !important; outline-offset: 3px;
    }
    .portfolio-admin-preview .menu-backdrop { pointer-events: none; }
  `;
  document.head.append(style);
  let active;
  function mark(element, scroll) {
    active?.classList.remove("portfolio-preview-active");
    active = element;
    active.classList.add("portfolio-preview-active");
    if (scroll) {
      for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (parent.tagName === "DETAILS") parent.open = true;
      }
      active.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }

  document.addEventListener("click", (event) => {
    const element = event.target.closest(selector);
    if (!element) {
      if (event.target.closest("a, button, form")) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    mark(element, false);
    const image = element.dataset.adminImage;
    window.parent.postMessage({ type: "portfolio:select", slot: image || element.dataset.adminText.split(" ")[0], kind: image ? "image" : "text" }, location.origin);
  }, true);

  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || event.source !== window.parent || event.data?.type !== "portfolio:focus") return;
    const { slot } = event.data;
    if (typeof slot !== "string") return;
    const selection = [...document.querySelectorAll(selector)].find((element) =>
      element.dataset.adminImage === slot || element.dataset.adminText?.split(" ").includes(slot)
    );
    if (selection) mark(selection, true);
  });
  window.parent.postMessage({ type: "portfolio:ready" }, location.origin);
})();
