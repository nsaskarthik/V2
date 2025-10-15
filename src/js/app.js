(function () {
  "use strict";
  const Router = (function () {
    const state = { topics: [], map: new Map(), ready: false };
    const keyFor = (hash) => {
      if (!hash) return "";
      let s = String(hash).toLowerCase().replace(/\s+/g, "");
      if (!s.startsWith("#")) s = "#" + s;
      if (!s.startsWith("#/")) s = "#/" + s.replace(/^#?\/?/, "");
      return s;
    };
    const makeKey = (topicId, routeId) =>
      keyFor(`#/${String(topicId).toLowerCase()}/${String(routeId).toLowerCase()}`);
    function readTheme() {
      try {
        return localStorage.getItem("portal-theme") || "";
      } catch {
        return "";
      }
    }
    function writeTheme(t) {
      try {
        localStorage.setItem("portal-theme", t);
      } catch {}
    }
    function getColorsFromCSS() {
      const s = getComputedStyle(document.documentElement);
      return Array.from({ length: 8 }, (_, i) =>
        s.getPropertyValue(`--chart-${i + 1}`).trim()
      ).filter(Boolean);
    }
    function rethemeAllCharts() {
      if (window.Charts?.updateTheme) {
        window.Charts.updateTheme();
        return;
      }
      const mode =
        document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const colors = window.Charts?.getChartColors?.() || getColorsFromCSS();
      (window.Charts?.charts || []).forEach((ch) =>
        ch?.updateOptions?.({ theme: { mode }, ...(colors ? { colors } : {}) }, false, true)
      );
    }
    function animateThemeChange(newTheme, onAfterTheme) {
      document.documentElement.classList.add("theme-transition");
      document.documentElement.setAttribute("data-theme", newTheme);
      requestAnimationFrame(() => {
        rethemeAllCharts();
        onAfterTheme?.();
        setTimeout(() => {
          document.documentElement.classList.remove("theme-transition");
        }, 400);
      });
    }
    function bindTheme() {
      const sel = document.getElementById("themeSelect");
      const curr = readTheme() || document.documentElement.getAttribute("data-theme") || "light";
      document.documentElement.setAttribute("data-theme", curr);
      if (sel && sel.value !== curr) sel.value = curr;
      const themeNameEl = document.getElementById("themeName");
      if (themeNameEl) themeNameEl.textContent = curr;
      sel?.addEventListener("change", (e) => {
        const t = e.target.value || "light";
        animateThemeChange(t, () => {
          const themeNameEl = document.getElementById("themeName");
          if (themeNameEl) themeNameEl.textContent = t;
        });
        writeTheme(t);
      });
    }
    async function bootstrap() {
      bindTheme();
      const cfg = await window.API.getConfig();
      state.topics = Array.isArray(cfg?.topics) ? cfg.topics : [];
      window.Sidebar.render(state.topics);
      for (const t of state.topics) {
        const topicId = t.id || t.title;
        for (const r of t.routes || []) {
          const k = makeKey(topicId, r.id || r.title);
          state.map.set(k, { topicId, ...r, key: k });
        }
      }
      state.ready = true;
      window.addEventListener("hashchange", onRoute);
      if (!location.hash) {
        const t = state.topics[0];
        const r = t?.routes?.find((x) => x.isDefault) || t?.routes?.[0];
        if (t && r) location.hash = makeKey(t.id || t.title, r.id || r.title);
      }
      onRoute();
    }
    function renderView(rec) {
      const container = document.getElementById("route-container");
      if (!container) return;
      const isOverview = rec.path === "inline:overview" || rec.id === "overview";
      const tpl = document.getElementById(isOverview ? "view-overview" : "view-charts-base");
      if (tpl) {
        container.innerHTML = tpl.innerHTML;
        // Animate view fade-in for premium feel
        container.classList.add("fade-in");
        setTimeout(() => container.classList.remove("fade-in"), 500);
      }
      const themeNameEl = document.getElementById("themeName");
      if (themeNameEl)
        themeNameEl.textContent = document.documentElement.getAttribute("data-theme") || "light";
    }
    async function onRoute() {
      if (!state.ready) return;
      const curr = keyFor(location.hash);
      if (!state.map.has(curr)) return;
      const rec = state.map.get(curr);
      window.Utils.skeleton();
      window.Breadcrumb.render(rec, state.topics);
      renderView(rec);
      window.Search?.init?.(rec);
      try {
        const payload = await window.API.getJSON(rec.api?.url);
        const tsEl = document.querySelector("[data-updated-at]");
        if (tsEl && payload?.timestamp) {
          tsEl.textContent = window.Utils.fmtUpdated?.(payload.timestamp) || "Updated just now";
        }
        window.Widgets.mount(rec, payload);
      } catch (e) {
        console.error("API getJSON failed:", e);
      }
    }
    return { bootstrap };
  })();
  window.addEventListener("DOMContentLoaded", () => Router.bootstrap());
})();
