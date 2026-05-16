export interface ArticleSeoProps {
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export interface BaseProps {
  title?: string;
  meta_title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  canonical?: string;
  /** Page type — use "article" for blog posts */
  type?: "website" | "article" | "product" | "profile";
  article?: ArticleSeoProps;
  /** Language code passed to <html lang=""> and og:locale */
  lang?: string;
}