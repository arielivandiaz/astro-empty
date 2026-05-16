export function initLagunaNavbar(): void {
  const header = document.querySelector<HTMLElement>(".lnav");
  const burger = document.getElementById("lnav-burger");
  const mobile = document.getElementById("lnav-mobile");

  // Sticky scroll class
  const onScroll = () => {
    header?.classList.toggle("lnav--scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile toggle
  burger?.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!isOpen));
    if (mobile) mobile.hidden = isOpen;
  });

  // Close mobile nav on link click
  mobile?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      if (mobile) mobile.hidden = true;
      burger?.setAttribute("aria-expanded", "false");
    });
  });
}
