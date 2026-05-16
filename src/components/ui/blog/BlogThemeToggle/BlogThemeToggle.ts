export function initBlogThemeToggle(): void {
  const STORAGE_KEY = "blog-night-mode";
  const btn = document.getElementById("blog-theme-toggle") as HTMLButtonElement | null;
  const page = document.querySelector(".blog-home-page") as HTMLElement | null;

  if (!btn || !page) return;

  function applyTheme(night: boolean) {
    page!.dataset.night = String(night);
    btn!.setAttribute("aria-label", night ? "Switch to day mode" : "Switch to night mode");
  }

  applyTheme(localStorage.getItem(STORAGE_KEY) === "true");

  btn.addEventListener("click", () => {
    const next = page.dataset.night !== "true";
    localStorage.setItem(STORAGE_KEY, String(next));
    applyTheme(next);
  });
}
