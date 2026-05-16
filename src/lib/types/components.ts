// ============================================================
// Shared component types — single source of truth.
// Import from here instead of from individual component files.
// ============================================================

// ----------------------------------------------------------
// Blog
// ----------------------------------------------------------

export interface BlogHeroCta {
  label: string;
  href: string;
}

export interface BlogHeroImage {
  src: string;
  alt: string;
}

export interface PostCardData {
  slug: string;
  title: string;
  description: string;
  heroImage?: { src: string; alt: string };
  tags: string[];
  date: string;
  dateFormatted: string;
  readingTime?: string;
}

// ----------------------------------------------------------
// Dashboard Classic
// ----------------------------------------------------------

export type FocusThemeMode = "dark" | "light";

export interface FocusNavItem {
  label: string;
  href: string;
  icon: string;
  active?: boolean;
}

export interface FocusSubtaskItem {
  id?: string;
  label: string;
  completed?: boolean;
}

export interface FocusTaskItem {
  id?: string;
  title: string;
  note?: string;
  color: string;
  completed?: boolean;
  urgent?: boolean;
  progress?: number;
  subtasks?: string;
  subtaskItems?: FocusSubtaskItem[];
  iconRight?: string;
}

// ----------------------------------------------------------
// Newsletter / CTA
// ----------------------------------------------------------

export interface NewsletterFormBaseProps {
  action?: string;
  method?: "get" | "post";
  title?: string;
  description?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  submitLabel?: string;
  emailFieldName?: string;
}

export const newsletterDefaultCopy = {
  title: "Newsletter",
  description: "Recibe novedades y artículos en tu correo.",
  emailLabel: "Correo electrónico",
  emailPlaceholder: "tu@email.com",
  submitLabel: "Suscribirme",
  emailFieldName: "email",
} as const;
