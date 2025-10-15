(function () {
  "use strict";

  let sortable = null;
  let routeId = "";
  let allWidgets = [];

  function teardown() {
    window.Charts?.destroyCharts?.();
    sortable?.destroy?.();
    sortable = null;
  }

  function cardHTML(w) {
    const title = w.title || w.id;
    return `
      <article class="col-span-12 md:col-span-6 lg:col-span-4" data-widget-id="${w.id}">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-lg p-3 flex flex-col h-full">
          <header class="hdr-row flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <button class="drag w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] cursor-grab" title="Drag" aria-label="Drag">
                <i data-lucide="grip-vertical" class="w-4 h-4"></i>
              </button>
              <div class="font-semibold truncate" title="${title}">${title}</div>
            </div>
            <div class="flex items-center gap-1.5">
              <button class="w-8 h-8 border border-[var(--border)] rounded-lg bg-[var(--card)] inline-flex items-center justify-center cursor-pointer hover:bg-[var(--border)] transition" data-action="open" aria-label="Expand" title="Expand">
                <i data-lucide="maximize-2" class="w-4 h-4"></i>
              </button>
              <button class="w-8 h-8 border-0 bg-transparent cursor-pointer rounded-lg hover:bg-[var(--border)] transition p-1" data-action="hide" aria-label="Hide" title="Hide">
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            </div>
          </header>
          <div class="flex-1">
            <div data-chart-id="${w.id}" style="height:220px"></div>
          </div>
        </div>
      </article>`;
  }

  function mountOneChart(w) {
    const el = document.querySelector(`[data-chart-id="${w.id}"]`);
    if (!el || !window.ApexCharts) return;
    const type = w.preferredType || "line";
    const opts = {
      chart: { type, height: el.clientHeight || 220, animations: { enabled: true } },
      series: w.data?.series || [],
      labels: w.data?.labels || [],
      colors: window.Charts?.getChartColors?.(),
      theme: { mode: window.Charts?.getThemeMode?.() },
      legend: { show: true },
      stroke: { curve: "smooth" },
    };
    try {
      const ch = new ApexCharts(el, opts);
      ch.render();
      window.Charts?.charts?.push?.(ch);
      el.addEventListener("click", () => window.Modal?.open?.(w));
    } catch {}
  }

  function renderGrid() {
    const grid = document.querySelector("[data-widget-grid]");
    if (!grid) return;
    const hidden = window.Prefs.getHidden(routeId);
    const visible = allWidgets.filter((w) => !hidden.has(w.id));
    grid.innerHTML = visible.length
      ? visible.map(cardHTML).join("")
      : '<div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">No widgets selected. Use search to add back.</div>';
    window.lucide?.createIcons?.();
    // Delay chart rendering until after transition ends for each widget
    visible.forEach((w) => {
      const widgetEl = grid.querySelector(`[data-widget-id="${w.id}"]`);
      if (!widgetEl) return;
      // If widget is transitioning, wait for transitionend
      if (getComputedStyle(widgetEl).transitionDuration !== "0s") {
        widgetEl.addEventListener("transitionend", function handler(e) {
          if (
            e.propertyName === "width" ||
            e.propertyName === "flex" ||
            e.propertyName === "transform"
          ) {
            mountOneChart(w);
            widgetEl.removeEventListener("transitionend", handler);
          }
        });
      } else {
        mountOneChart(w);
      }
    });
    grid.addEventListener("click", onGridClick);
    sortable = new Sortable(grid, {
      animation: 120,
      handle: ".drag",
      draggable: "article",
      onEnd() {
        const ids = [...grid.querySelectorAll("[data-widget-id]")].map((el) =>
          el.getAttribute("data-widget-id")
        );
        window.Prefs.setOrder(routeId, ids);
      },
    });
  }

  function onGridClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const card = btn.closest("[data-widget-id]");
    const id = card?.getAttribute("data-widget-id");
    if (!id) return;
    const w = allWidgets.find((x) => x.id === id);
    if (!w) return;
    if (action === "open") {
      window.Modal?.open?.(w);
      return;
    }
    if (action === "hide") {
      window.Prefs.addHidden(routeId, id);
      card?.remove();
      renderGrid();
      return;
    }
  }

  function mount(rec, payload) {
    teardown();
    routeId = rec.id || rec.routeId || "route";
    allWidgets = Array.isArray(payload.widgets) ? payload.widgets.slice(0, 20) : [];
    renderGrid();
  }

  window.addEventListener("hashchange", () => teardown());

  window.Widgets = {
    mount,
    searchByTitle: (q) => {
      q = String(q || "")
        .trim()
        .toLowerCase();
      if (!q) return [];
      const hidden = window.Prefs.getHidden(routeId);
      return allWidgets
        .filter((w) => (w.title || w.id || "").toLowerCase().includes(q))
        .map((w) => ({ id: w.id, title: w.title || w.id, hidden: hidden.has(w.id) }));
    },
    toggleHidden: (id) => {
      const hidden = window.Prefs.getHidden(routeId);
      if (hidden.has(id)) {
        window.Prefs.removeHidden(routeId, id);
        renderGrid();
      } else {
        window.Prefs.addHidden(routeId, id);
        renderGrid();
      }
    },
    listAll: () => {
      const h = window.Prefs.getHidden(routeId);
      return allWidgets.map((w) => ({ id: w.id, title: w.title || w.id, hidden: h.has(w.id) }));
    },
    isHidden: (id) => window.Prefs.getHidden(routeId).has(id),
  };
})();
