(function () {
  "use strict";
  function tpl(topicName, routeName) {
    return `
    <nav class="breadcrumb-bar" aria-label="Breadcrumb">
      <div class="crumbs">
        <span class="topic-label">${topicName}</span>
        <span class="crumb-divider" aria-hidden="true">\u203a</span>
        <span class="route-label">${routeName}</span>
      </div>
      <div class="breadcrumb-actions">
        <div id="chartSearchMount" class="search-host"></div>
        <button id="refreshRoute" class="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--border)]" title="Refresh">
          <i data-lucide="refresh-ccw" class="w-4 h-4"></i>
        </button>
      </div>
    </nav>`;
  }
  window.Breadcrumb = {
    render(rec, topics) {
      const wrap = window.Utils.breadcrumb();
      if (!wrap) return;
      const topic = topics.find(
        (t) => (t.id || t.title || "").toLowerCase() === rec.topicId.toLowerCase()
      );
      const route = (topic?.routes || []).find(
        (r) => (r.id || r.title || "").toLowerCase() === (rec.id || "").toLowerCase()
      );
      wrap.innerHTML = tpl(topic?.title || rec.topicId, route?.title || rec.id);
      window.lucide?.createIcons?.();
      document
        .getElementById("refreshRoute")
        ?.addEventListener("click", () => window.dispatchEvent(new Event("hashchange")));
    },
  };
})();
