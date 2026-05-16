// Custom DOM event types for the classic dashboard.
// Augments DocumentEventMap so addEventListener calls are fully typed.

export interface ClassicDashboardAddTaskDetail {
  title: string;
}

declare global {
  interface DocumentEventMap {
    "classic-dashboard:add-task": CustomEvent<ClassicDashboardAddTaskDetail>;
  }
}
