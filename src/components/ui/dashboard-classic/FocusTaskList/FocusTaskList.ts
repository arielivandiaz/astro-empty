import { slugify } from "@/lib/utils/slugify";
import "@/lib/types/events";

const STORAGE_KEY = "classic-dashboard:tasks:v1";
const CREATED_TASKS_STORAGE_KEY = "classic-dashboard:created-tasks:v1";
const TASK_COLORS = ["#ff7e33", "#ffda2d", "#4ade80", "#60a5fa", "#a78bfa", "#f472b6"];

type CreatedTask = { id: string; title: string; color: string };
type StoredTaskState = { checked?: boolean; expanded?: boolean; subtasks?: Record<string, boolean> };
type StoredState = Record<string, StoredTaskState>;

const readState = (): StoredState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredState;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
};

const writeState = (state: StoredState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch { /* ignore quota/private mode */ }
};

const readCreatedTasks = (): CreatedTask[] => {
  try {
    const raw = localStorage.getItem(CREATED_TASKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CreatedTask[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeCreatedTasks = (tasks: CreatedTask[]): void => {
  try {
    localStorage.setItem(CREATED_TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch { /* ignore */ }
};

const getTaskId = (taskCard: Element): string => taskCard.getAttribute("data-task-id") ?? "";

const syncTaskCardState = (input: HTMLInputElement): void => {
  const taskCard = input.closest(".focus-task");
  if (!taskCard) return;
  const wasCompleted = taskCard.classList.contains("is-completed");
  taskCard.classList.toggle("is-completed", input.checked);
  if (!wasCompleted && input.checked) {
    taskCard.classList.remove("is-just-completed");
    (taskCard as HTMLElement).offsetWidth; // force reflow to replay animation
    taskCard.classList.add("is-just-completed");
    window.setTimeout(() => taskCard.classList.remove("is-just-completed"), 360);
  }
};

const updateSubtaskSummary = (taskCard: Element): void => {
  const summary = taskCard.querySelector<HTMLElement>("[data-subtask-summary='true']");
  if (!summary) return;
  const subtaskChecks = taskCard.querySelectorAll<HTMLInputElement>("input[data-subtask-toggle='true']");
  const completed = Array.from(subtaskChecks).filter((cb) => cb.checked).length;
  summary.textContent = `${completed}/${subtaskChecks.length} subtasks`;
};

const syncTaskFromSubtasks = (taskCard: Element): void => {
  const taskToggle = taskCard.querySelector<HTMLInputElement>("input[data-task-toggle='true']");
  if (!taskToggle) return;
  const subtaskChecks = taskCard.querySelectorAll<HTMLInputElement>("input[data-subtask-toggle='true']");
  if (subtaskChecks.length === 0) return;
  const allCompleted = Array.from(subtaskChecks).every((cb) => cb.checked);
  taskToggle.checked = allCompleted;
  syncTaskCardState(taskToggle);
  updateSubtaskSummary(taskCard);
};

const persistTaskState = (taskCard: Element): void => {
  const taskId = getTaskId(taskCard);
  if (!taskId) return;
  const state = readState();
  const taskToggle = taskCard.querySelector<HTMLInputElement>("input[data-task-toggle='true']");
  const expandToggle = taskCard.querySelector<HTMLElement>("[data-expand-toggle='true']");
  const subtaskChecks = taskCard.querySelectorAll<HTMLInputElement>("input[data-subtask-toggle='true']");
  const subtasks: Record<string, boolean> = {};
  subtaskChecks.forEach((cb, i) => {
    subtasks[cb.dataset.subtaskId ?? `subtask-${i}`] = cb.checked;
  });
  state[taskId] = {
    checked: taskToggle?.checked ?? false,
    expanded: expandToggle?.getAttribute("aria-expanded") === "true",
    subtasks,
  };
  writeState(state);
};

const restoreTaskState = (taskCard: Element, state: StoredState): void => {
  const taskId = getTaskId(taskCard);
  if (!taskId || !state[taskId]) return;
  const saved = state[taskId];

  const taskToggle = taskCard.querySelector<HTMLInputElement>("input[data-task-toggle='true']");
  if (taskToggle && typeof saved.checked === "boolean") {
    taskToggle.checked = saved.checked;
    syncTaskCardState(taskToggle);
  }

  const subtaskChecks = taskCard.querySelectorAll<HTMLInputElement>("input[data-subtask-toggle='true']");
  subtaskChecks.forEach((cb, i) => {
    const id = cb.dataset.subtaskId ?? `subtask-${i}`;
    const checked = saved.subtasks?.[id];
    if (typeof checked !== "boolean") return;
    cb.checked = checked;
    cb.closest("li")?.querySelector<HTMLElement>(".focus-task__subtask-label")
      ?.classList.toggle("is-completed", checked);
  });

  if (subtaskChecks.length > 0) syncTaskFromSubtasks(taskCard);

  const toggleButton = taskCard.querySelector<HTMLButtonElement>("[data-right-toggle='true']");
  if (toggleButton && typeof saved.expanded === "boolean") {
    taskCard.classList.toggle("is-expanded", saved.expanded);
    toggleButton.setAttribute("aria-expanded", saved.expanded ? "true" : "false");
  }
};

const appendCreatedTask = (taskList: HTMLElement, task: CreatedTask): void => {
  const templateCard = document.querySelector(".focus-task-list__template .focus-task");
  if (!(templateCard instanceof HTMLElement)) return;
  if (taskList.querySelector(`.focus-task[data-task-id='${task.id}']`)) return;

  const taskCard = templateCard.cloneNode(true) as HTMLElement;
  taskCard.setAttribute("data-task-id", task.id);
  taskCard.style.setProperty("--task-accent", task.color);
  taskCard.classList.remove("is-completed", "is-expanded", "is-just-completed");

  const heading = taskCard.querySelector("h4");
  if (heading) heading.textContent = task.title;

  const taskCheckbox = taskCard.querySelector<HTMLInputElement>("input[data-task-toggle='true']");
  if (taskCheckbox) taskCheckbox.checked = false;

  const meta = taskCard.querySelector<HTMLElement>("[data-subtask-summary='true']");
  if (meta) meta.textContent = "";

  taskCard.querySelector<HTMLElement>(".focus-task__progress")?.remove();

  const rightToggle = taskCard.querySelector<HTMLButtonElement>("[data-right-toggle='true']");
  if (rightToggle) rightToggle.setAttribute("aria-expanded", "false");

  taskList.prepend(taskCard);
};

const addSubtaskToCard = (taskCard: Element, label: string): void => {
  const list = taskCard.querySelector<HTMLUListElement>(".focus-task__subtasks ul");
  const templateLi = taskCard.querySelector<HTMLLIElement>(".focus-task__subtask-template li");
  if (!list || !templateLi) return;

  const clone = templateLi.cloneNode(true) as HTMLLIElement;
  const checkbox = clone.querySelector<HTMLInputElement>("input[data-subtask-toggle='true']");
  const text = clone.querySelector<HTMLElement>(".focus-task__subtask-label");
  if (!checkbox || !text) return;

  const taskId = getTaskId(taskCard) || "task";
  checkbox.dataset.subtaskId = `${taskId}-subtask-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  checkbox.checked = false;
  text.textContent = label;
  text.classList.remove("is-completed");
  list.appendChild(clone);
  syncTaskFromSubtasks(taskCard);
  persistTaskState(taskCard);
};

export function initTaskList(): void {
  document.querySelectorAll<HTMLElement>(".focus-task-list").forEach((taskList) => {
    if (taskList.dataset.bound === "true") return;
    taskList.dataset.bound = "true";

    taskList.querySelectorAll<HTMLInputElement>(".focus-task input[type='checkbox'][data-task-toggle='true']")
      .forEach((cb) => syncTaskCardState(cb));

    const storedState = readState();
    taskList.querySelectorAll(".focus-task").forEach((card) => {
      restoreTaskState(card, storedState);
      syncTaskFromSubtasks(card);
    });

    readCreatedTasks().forEach((task) => appendCreatedTask(taskList, task));
    taskList.querySelectorAll(".focus-task").forEach((card) => {
      restoreTaskState(card, storedState);
      syncTaskFromSubtasks(card);
    });

    taskList.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || target.type !== "checkbox") return;
      const taskCard = target.closest(".focus-task");
      if (!taskCard) return;

      if (target.dataset.taskToggle === "true") {
        taskCard.querySelectorAll<HTMLInputElement>("input[data-subtask-toggle='true']").forEach((cb) => {
          cb.checked = target.checked;
          cb.closest("li")?.querySelector<HTMLElement>(".focus-task__subtask-label")
            ?.classList.toggle("is-completed", cb.checked);
        });
        updateSubtaskSummary(taskCard);
        syncTaskCardState(target);
        persistTaskState(taskCard);
        return;
      }

      if (target.dataset.subtaskToggle === "true") {
        target.closest("li")?.querySelector<HTMLElement>(".focus-task__subtask-label")
          ?.classList.toggle("is-completed", target.checked);
        syncTaskFromSubtasks(taskCard);
        persistTaskState(taskCard);
      }
    });

    taskList.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const taskCard = target.closest(".focus-task");
      if (!taskCard) return;

      if (target.closest<HTMLElement>("[data-left-toggle='true']")) {
        if (target instanceof HTMLInputElement && target.type === "checkbox") return;
        taskCard.querySelector<HTMLInputElement>("input[data-task-toggle='true']")?.click();
        return;
      }

      const addButton = target.closest<HTMLButtonElement>("[data-subtask-add='true']");
      if (addButton) {
        const input = taskCard.querySelector<HTMLInputElement>("[data-subtask-input='true']");
        if (!input) return;
        const label = input.value.trim();
        if (!label) { input.focus(); return; }
        addSubtaskToCard(taskCard, label);
        input.value = "";
        input.focus();
        return;
      }

      const toggleButton = target.closest<HTMLButtonElement>("[data-right-toggle='true']");
      if (!toggleButton) return;
      const expanded = taskCard.classList.toggle("is-expanded");
      toggleButton.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (expanded && taskCard.querySelectorAll("input[data-subtask-toggle='true']").length === 0) {
        taskCard.querySelector<HTMLInputElement>("[data-subtask-input='true']")?.focus();
      }
      persistTaskState(taskCard);
    });

    taskList.addEventListener("keydown", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || event.key !== "Enter") return;
      if (target.dataset.subtaskInput !== "true") return;
      event.preventDefault();
      const taskCard = target.closest(".focus-task");
      if (!taskCard) return;
      const label = target.value.trim();
      if (!label) return;
      addSubtaskToCard(taskCard, label);
      target.value = "";
    });

    document.addEventListener("classic-dashboard:add-task", (event) => {
      const { title } = event.detail ?? {};
      if (!title?.trim()) return;
      const id = `task-${slugify(title)}-${Date.now().toString(36)}`;
      const createdTask: CreatedTask = {
        id,
        title: title.trim(),
        color: TASK_COLORS[Math.floor(Math.random() * TASK_COLORS.length)],
      };
      appendCreatedTask(taskList, createdTask);
      const current = readCreatedTasks();
      current.push(createdTask);
      writeCreatedTasks(current);
    });
  });
}
