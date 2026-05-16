export function initBlogHomeSearch(): void {
  const searchInput = document.getElementById("blog-search-input") as HTMLInputElement | null;
  const clearBtn = document.getElementById("blog-search-clear") as HTMLButtonElement | null;
  const tagFilters = document.getElementById("blog-tag-filters");
  const grid = document.getElementById("blog-post-grid");
  const noResults = document.getElementById("blog-no-results");
  const countEl = document.getElementById("blog-post-count") as HTMLElement | null;

  if (!searchInput || !grid || !noResults) return;

  const cards = Array.from(grid.querySelectorAll<HTMLElement>(".blog-card"));
  const singular = countEl?.dataset.singular ?? "article";
  const plural = countEl?.dataset.plural ?? "articles";

  let activeTag = "";
  let searchQuery = "";

  function filterCards(): void {
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.dataset.title ?? "";
      const desc = card.dataset.description ?? "";
      const tags = card.dataset.tags ?? "";

      const matchesSearch =
        !searchQuery ||
        title.includes(searchQuery) ||
        desc.includes(searchQuery) ||
        tags.includes(searchQuery);

      const matchesTag = !activeTag || tags.split(",").includes(activeTag);

      const visible = matchesSearch && matchesTag;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });

    noResults!.hidden = visibleCount > 0;

    if (countEl) {
      countEl.textContent = `${visibleCount} ${visibleCount === 1 ? singular : plural}`;
    }
  }

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = searchQuery === "";
    filterCards();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      clearBtn.hidden = true;
      filterCards();
    });
  }

  if (tagFilters) {
    tagFilters.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-tag]");
      if (!btn) return;

      activeTag = btn.dataset.tag ?? "";

      tagFilters
        .querySelectorAll<HTMLButtonElement>("[data-tag]")
        .forEach((b) => {
          b.classList.toggle("blog-home-tags__pill--active", b === btn);
        });

      filterCards();
    });
  }
}
