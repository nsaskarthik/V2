(function () {
  "use strict";

  const Search = {
    init(rec) {
      this.routeId = rec.id || rec.routeId || "route";
      this.mount = document.getElementById("chartSearchMount");
      if (!this.mount) return;

      this.teardown();
      this.mount.innerHTML = this.buttonTemplate();
      this.toggle = this.mount.querySelector("[data-chart-palette-toggle]");
      this.overlay = this.buildOverlay();
      this.panel = this.overlay.querySelector("[data-chart-palette-panel]");
      this.closeBtn = this.overlay.querySelector("[data-chart-palette-close]");
      this.input = this.overlay.querySelector("#chartSearch");
      this.clear = this.overlay.querySelector("#chartSearchClear");
      this.results = this.overlay.querySelector("#chartSearchResults");
      this.countLabel = this.overlay.querySelector("[data-chart-count]");

      window.lucide?.createIcons?.();
      this.bind();
    },

    teardown() {
      const existing = document.querySelector("[data-chart-palette-overlay-root]");
      if (existing) existing.remove();
      this.toggle = this.overlay = this.panel = this.input = this.clear = this.results = null;
    },

    buttonTemplate() {
      return `<button
        type="button"
        data-chart-palette-toggle
        class="chart-palette-toggle inline-flex items-center gap-2 px-3 h-9 rounded-full border border-[color-mix(in_oklab,var(--border),transparent_18%)] bg-[color-mix(in_oklab,var(--card),transparent_10%)] text-sm font-medium text-[color-mix(in_oklab,var(--fg),var(--muted) 35%)] hover:border-[color-mix(in_oklab,var(--accent),transparent_65%)] hover:text-[var(--fg)] transition"
      >
        <i data-lucide="wand-2" class="w-4 h-4 opacity-80"></i>
        <span>Charts Palette</span>
      </button>`;
    },

    overlayTemplate() {
      return `
        <div class="chart-palette-overlay hidden" data-chart-palette-overlay-root>
          <div class="chart-palette-panel" data-chart-palette-panel role="dialog" aria-modal="true" tabindex="-1">
            <header class="palette-heading">
              <div>
                <h2>Charts Palette</h2>
                <p>Quickly surface the visuals you care about. Toggle charts to show or hide them.</p>
              </div>
              <button class="palette-close" data-chart-palette-close aria-label="Close charts palette">
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            </header>

            <div class="palette-search">
              <i data-lucide="search" class="w-4 h-4 opacity-70"></i>
              <input
                id="chartSearch"
                type="text"
                placeholder="Search charts by name or type..."
                aria-label="Search charts"
              />
              <button id="chartSearchClear" class="palette-clear" aria-label="Clear search">
                <i data-lucide="eraser" class="w-4 h-4"></i>
              </button>
            </div>

            <div class="palette-meta">
              <span data-chart-count>0 results</span>
              <span class="palette-helper">Tap a row to toggle visibility</span>
            </div>

            <div id="chartSearchResults" class="palette-results hidden" role="listbox" aria-label="Charts"></div>
          </div>
        </div>`;
    },

    buildOverlay() {
      const tpl = document.createElement("template");
      tpl.innerHTML = this.overlayTemplate();
      const overlay = tpl.content.firstElementChild;
      document.body.appendChild(overlay);
      return overlay;
    },

    bind() {
      this.toggle?.addEventListener("click", () => this.open());
      this.closeBtn?.addEventListener("click", () => this.close());
      this.overlay?.addEventListener("click", (e) => {
        if (e.target === this.overlay) this.close();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.close();
      });

      this.input?.addEventListener("input", () => {
        const q = this.input.value.trim();
        this.showResults(q ? this.search(q) : this.allItems());
      });
      this.input?.addEventListener("focus", () => this.showResults(this.allItems()));
      this.clear?.addEventListener("click", () => {
        this.input.value = "";
        this.input.focus();
        this.showResults(this.allItems());
      });
      this.results?.addEventListener("click", (e) => {
        const row = e.target.closest("[data-id]");
        if (!row) return;
        window.Widgets.toggleHidden(row.dataset.id);
        const q = this.input.value.trim();
        this.showResults(q ? this.search(q) : this.allItems());
      });
    },

    allItems() {
      return window.Widgets.listAll?.() || [];
    },

    search(q) {
      q = q.toLowerCase();
      return this.allItems().filter((w) => (w.title || w.id || "").toLowerCase().includes(q));
    },

    showResults(items) {
      if (!this.results) return;
      const html = items.length
        ? items
            .map((item) => {
              const title = item.title || item.id;
              const active = !item.hidden;
              return `<button class="search-result-row ${active ? "is-active" : "is-hidden"}" data-id="${
                item.id
              }" role="option" aria-selected="${active}">
                  <div class="row-meta">
                    <span class="row-title">${title}</span>
                    <span class="row-status">${active ? "Visible" : "Hidden"}</span>
                  </div>
                  <span class="row-action">${active ? "&times;" : "+"}</span>
                </button>`;
            })
            .join("")
        : '<div class="search-result-empty">No charts matched your search.</div>';
      this.results.innerHTML = html;
      this.results.classList.remove("hidden");
      if (this.countLabel) {
        this.countLabel.textContent = `${items.length} ${items.length === 1 ? "result" : "results"}`;
      }
    },

    hideResults() {
      if (!this.results) return;
      this.results.classList.add("hidden");
      this.results.innerHTML = "";
      if (this.countLabel) this.countLabel.textContent = "0 results";
    },

    open() {
      document.body.classList.add("chart-palette-open");
      this.overlay?.classList.remove("hidden");
      requestAnimationFrame(() => {
        this.overlay?.classList.add("is-visible");
        this.panel?.focus?.();
        this.showResults(this.allItems());
        this.input?.focus();
      });
    },

    close() {
      document.body.classList.remove("chart-palette-open");
      if (!this.overlay) return;
      this.overlay.classList.remove("is-visible");
      setTimeout(() => this.overlay?.classList.add("hidden"), 200);
      this.hideResults();
      this.input?.blur();
    },
  };

  window.Search = Search;
})();
