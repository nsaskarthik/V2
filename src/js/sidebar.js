(function () {
  "use strict";
  window.Sidebar = {
    PALETTE: ["#2563eb", "#eab308", "#22c55e", "#ef4444", "#a855f7", "#06b6d4", "#f97316"],
    render(topics) {
      const nav = window.Utils.sidebar();
      if (!nav) return;
      if (!topics?.length) {
        nav.innerHTML = '<div class="text-[var(--muted)] p-2">No topics</div>';
        return;
      }
      nav.innerHTML = topics
        .map((topic, idx) => {
          const routes = (topic.routes || []).filter((r) => !r.hidden);
          if (!routes.length) return "";
          const color = topic.color || window.Sidebar.PALETTE[idx % window.Sidebar.PALETTE.length];
          return `<details class="mb-2.5" style="--topic-color:${color}">
          <summary class="flex items-center justify-between cursor-pointer px-2 py-2 text-[var(--muted)] gap-2 rounded-lg hover:bg-[var(--border)] transition">
            <div class="flex items-center gap-2">
              ${
                topic.icon
                  ? `<i data-lucide="${topic.icon}" style="color:var(--topic-color)"></i>`
                  : ""
              }
              <span class="title text-[var(--fg)]">${topic.title || topic.id}</span>
            </div>
            <span class="chev transition-transform duration-200">\u25be</span>
          </summary>
          <ul class="list-none mt-1.5 ml-3.5 pl-2.5 border-l border-dashed border-[var(--border)]">
            ${routes
              .map(
                (route) => `
              <li>
                <a href="#/${(topic.id || topic.title).toLowerCase()}/${(
                  route.id || route.title
                ).toLowerCase()}" data-nav
                   class="flex gap-2 items-center px-2 py-2 rounded-lg no-underline text-[var(--fg)] hover:bg-[var(--card)] transition">
                  ${
                    route.icon
                      ? `<i data-lucide="${route.icon}" style="color:var(--topic-color)"></i>`
                      : '<span class="ico">\u2022</span>'
                  }
                  <span class="label">${route.title || route.id}</span>
                </a>
              </li>`
              )
              .join("")}
          </ul>
        </details>`;
        })
        .join("");
      window.lucide?.createIcons?.();
    },
  };
})();
