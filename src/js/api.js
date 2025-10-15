(function () {
  "use strict";
  const MOCK_PAYLOADS = {
    "mock://subtopic_all": {
      routeId: "subtopic_example",
      title: "Example Subtopic",
      timestamp: "2025-10-05T00:00:00Z",
      widgets: [
        {
          id: "widget_01",
          title: "Records Today",
          preferredType: "donut",
          allowedTypes: ["donut", "bar"],
          data: { series: [44], labels: ["complete"] },
        },
        {
          id: "widget_02",
          title: "Interfaces Up (%)",
          preferredType: "donut",
          allowedTypes: ["donut", "bar"],
          data: { series: [97], labels: ["up"] },
        },
        {
          id: "widget_03",
          title: "Traffic (24h)",
          preferredType: "area",
          allowedTypes: ["area", "line", "bar"],
          data: {
            series: [{ name: "msgs", data: [12, 16, 8, 22, 28, 21, 26, 33, 31, 29, 34, 40] }],
            labels: [
              "01h",
              "03h",
              "05h",
              "07h",
              "09h",
              "11h",
              "13h",
              "15h",
              "17h",
              "19h",
              "21h",
              "23h",
            ],
          },
        },
        {
          id: "widget_04",
          title: "Errors by Source",
          preferredType: "bar",
          allowedTypes: ["bar", "line", "area"],
          data: {
            series: [{ name: "errors", data: [18, 12, 9, 5] }],
            labels: ["ADT", "LAB", "PHARM", "RAD"],
          },
        },
        {
          id: "widget_05",
          title: "Error Trend (7d)",
          preferredType: "line",
          allowedTypes: ["line", "area", "bar"],
          data: {
            series: [{ name: "errors", data: [9, 14, 11, 20, 16, 13, 7] }],
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          },
        },
        {
          id: "widget_06",
          title: "DQ Pass Rate (7w)",
          preferredType: "area",
          allowedTypes: ["area", "line", "bar"],
          data: {
            series: [{ name: "pass %", data: [92, 91, 93, 89, 95, 96, 94] }],
            labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
          },
        },
        {
          id: "widget_07",
          title: "Rules by Category",
          preferredType: "bar",
          allowedTypes: ["bar", "area", "line"],
          data: {
            series: [{ name: "rules", data: [24, 18, 31, 12] }],
            labels: ["Required", "Format", "Range", "Lookup"],
          },
        },
        {
          id: "widget_08",
          title: "Latency (p95)",
          preferredType: "line",
          allowedTypes: ["line", "area"],
          data: {
            series: [{ name: "p95", data: [120, 118, 134, 110, 98, 130, 115] }],
            labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"],
          },
        },
        {
          id: "widget_09",
          title: "Throughput (msgs/min)",
          preferredType: "area",
          allowedTypes: ["area", "line", "bar"],
          data: {
            series: [{ name: "throughput", data: [320, 400, 360, 420, 480, 500, 450] }],
            labels: ["01", "02", "03", "04", "05", "06", "07"],
          },
        },
        {
          id: "widget_10",
          title: "Queue Depth",
          preferredType: "bar",
          allowedTypes: ["bar", "line"],
          data: {
            series: [{ name: "depth", data: [5, 8, 3, 6, 2, 7, 4] }],
            labels: ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7"],
          },
        },
        {
          id: "widget_11",
          title: "Success Rate",
          preferredType: "area",
          allowedTypes: ["area", "line", "bar"],
          data: {
            series: [{ name: "success", data: [98, 99, 97, 99, 96, 98, 99] }],
            labels: ["S1", "S2", "S3", "S4", "S5", "S6", "S7"],
          },
        },
        {
          id: "widget_12",
          title: "CPU Utilization",
          preferredType: "line",
          allowedTypes: ["line", "area"],
          data: {
            series: [{ name: "cpu", data: [12, 24, 18, 30, 28, 26, 22] }],
            labels: ["00", "04", "08", "12", "16", "20", "24"],
          },
        },
      ],
    },
  };
  window.API = {
    async getConfig() {
      const el = document.getElementById("portal-config");
      if (!el) throw new Error("Config not found");
      return JSON.parse(el.textContent);
    },
    async getJSON(url, theme) {
      if (url.startsWith("mock://")) {
        await new Promise((r) => setTimeout(r, 50));
        if (!(url in MOCK_PAYLOADS)) throw new Error("Mock payload missing: " + url);
        return JSON.parse(JSON.stringify(MOCK_PAYLOADS[url]));
      }
      const u = new URL(url, location.origin);
      if (theme) u.searchParams.set("theme", theme);
      const res = await fetch(u.pathname + u.search, { cache: "no-store" });
      if (!res.ok) throw new Error(u + " \u2192 " + res.status);
      return res.json();
    },
  };
})();
