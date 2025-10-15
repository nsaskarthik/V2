(function () {
  "use strict";
  window.Charts = (function () {
    let charts = [];
    function getChartColors() {
      const style = getComputedStyle(document.documentElement);
      return Array.from({ length: 7 }, (_, i) => style.getPropertyValue(`--chart-${i + 1}`).trim());
    }
    function getThemeMode() {
      const theme = document.documentElement.getAttribute("data-theme") || "light";
      return ["dark", "midnight", "glass", "neon", "matrix"].includes(theme) ? "dark" : "light";
    }
    function destroyCharts() {
      charts.forEach((ch) => ch?.destroy?.());
      charts = [];
    }
    function updateTheme() {
      const mode = getThemeMode();
      const colors = getChartColors();
      charts.forEach((ch) => ch?.updateOptions?.({ theme: { mode }, colors }, false, true));
    }
    return { charts, destroyCharts, updateTheme, getChartColors, getThemeMode };
  })();
})();
