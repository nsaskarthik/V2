(function () {
  "use strict";
  window.Modal = (function () {
    const dlg = document.getElementById("chartModal");
    const titleEl = document.getElementById("modalTitle");
    const typeSel = document.getElementById("modalType");
    const chartEl = document.getElementById("modalChart");
    let chart = null,
      current = null;
    function destroy() {
      chart?.destroy?.();
      chart = null;
      chartEl.innerHTML = "";
    }
    function renderChart(w, type) {
      destroy();
      const opts = {
        chart: { type, height: chartEl.clientHeight || 480, animations: { enabled: true } },
        series: w.data?.series || [],
        labels: w.data?.labels || [],
        colors: window.Charts.getChartColors(),
        theme: { mode: window.Charts.getThemeMode() },
        legend: { show: true },
        stroke: { curve: "smooth" },
      };
      chart = new ApexCharts(chartEl, opts);
      chart.render();
    }
    function open(w) {
      current = w;
      titleEl.textContent = w.title || w.id || "Chart";
      const allowed =
        w.allowedTypes && w.allowedTypes.length ? w.allowedTypes : ["line", "area", "bar", "donut"];
      typeSel.innerHTML = allowed.map((t) => `<option value="${t}">${t}</option>`).join("");
      typeSel.value =
        w.preferredType && allowed.includes(w.preferredType) ? w.preferredType : allowed[0];
      renderChart(w, typeSel.value);
      if (!dlg.open) dlg.showModal();
    }
    typeSel?.addEventListener("change", (e) => {
      if (!current) return;
      renderChart(current, e.target.value);
    });
    dlg?.addEventListener("close", () => {
      destroy();
      current = null;
    });
    return { open };
  })();
})();
