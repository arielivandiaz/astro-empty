export function initFocusQuickAdd(): void {
  document.querySelectorAll<HTMLElement>(".focus-quick-add").forEach((root) => {
    if (root.dataset.bound === "true") return;
    root.dataset.bound = "true";

    const input = root.querySelector<HTMLInputElement>("[data-quick-add-input='true']");
    const submit = root.querySelector<HTMLButtonElement>("[data-quick-add-submit='true']");
    if (!input || !submit) return;

    const dispatchAddTask = () => {
      const title = input.value.trim();
      if (!title) { input.focus(); return; }
      document.dispatchEvent(new CustomEvent("classic-dashboard:add-task", { detail: { title } }));
      input.value = "";
      input.focus();
    };

    submit.addEventListener("click", dispatchAddTask);
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      dispatchAddTask();
    });
  });
}
