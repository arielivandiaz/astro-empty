import type { FocusNavItem, FocusTaskItem } from "@/components/ui/dashboard-classic/classic-types";

export interface TodoBoardDto {
  id: string;
  title: string;
  subtitle: string;
  navItems: FocusNavItem[];
  tasks: FocusTaskItem[];
  completedCount: number;
  totalCount: number;
  streakLabel: string;
  apiSource: string;
  fetchedAt: string;
}

const mockBoards: Record<string, Omit<TodoBoardDto, "apiSource" | "fetchedAt">> = {
  classic: {
    id: "classic",
    title: "Classic Dashboard",
    subtitle: "Productivity Dashboard",
    navItems: [
      { label: "Inbox", href: "/classic-dashboard", icon: "📥" },
      { label: "Today", href: "/classic-dashboard", icon: "📅", active: true },
      { label: "Upcoming", href: "/classic-dashboard", icon: "🗓" },
      { label: "Projects", href: "/classic-dashboard", icon: "📁" },
      { label: "Completed", href: "/classic-dashboard", icon: "✅" },
    ],
    tasks: [
      {
        id: "morning-exercise",
        title: "Morning Exercise & Yoga",
        note: "Completed 8:00 AM",
        color: "#ff7e33",
        completed: true,
        iconRight: "⋮⋮",
      },
      {
        id: "product-launch-prep",
        title: "Product Launch Prep",
        subtasks: "Due 2:00 PM",
        subtaskItems: [
          { id: "slide-deck", label: "Update slide deck", completed: false },
          { id: "venue-booking", label: "Confirm venue booking", completed: true },
          { id: "send-invitations", label: "Send invitations", completed: false },
        ],
        color: "#ffda2d",
        progress: 33,
        iconRight: "⋯",
      },
      {
        id: "client-feedback",
        title: "Client Feedback Review",
        note: "Acme Corp Redesign",
        color: "#4ade80",
        iconRight: "📎",
      },
      {
        id: "team-sync",
        title: "Team Sync Meeting",
        note: "Meeting link attached",
        color: "#60a5fa",
        urgent: true,
        iconRight: "🎥",
      },
      {
        id: "q3-strategy",
        title: "Draft Q3 Strategy",
        note: "Completed 11:30 AM",
        color: "#a78bfa",
        completed: true,
        iconRight: "🕘",
      },
      {
        id: "weekend-hike",
        title: "Plan Weekend Hike",
        note: "Personal Goal",
        color: "#f472b6",
        iconRight: "📍",
      },
    ],
    completedCount: 5,
    totalCount: 7,
    streakLabel: "Streak: 12 Days",
  },
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getTodoBoard(boardId: string): Promise<TodoBoardDto> {
  await sleep(120);
  const board = mockBoards[boardId] ?? mockBoards.classic;

  return {
    ...board,
    apiSource: `/api/todo-boards/${board.id}.json`,
    fetchedAt: new Date().toISOString(),
  };
}
