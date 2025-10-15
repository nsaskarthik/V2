(function () {
  "use strict";
  window.Utils = {
    container: () => document.getElementById("route-container"),
    breadcrumb: () => document.getElementById("breadcrumb"),
    sidebar: () => document.getElementById("sidebar"),
    theme() {
      return document.documentElement.getAttribute("data-theme") || "light";
    },
    skeleton() {
      const c = window.Utils.container();
      if (!c) return;
      c.innerHTML =
        '<div class="animate-pulse"><div class="grid grid-cols-12 gap-3"><div class="col-span-12 h-24 rounded-xl bg-gray-200"></div><div class="col-span-12 h-24 rounded-xl bg-gray-200"></div><div class="col-span-12 h-24 rounded-xl bg-gray-200"></div></div></div>';
    },
  };
})();
