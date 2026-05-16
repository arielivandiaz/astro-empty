import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import config from "@/config/config.json";
import blogEn from "@/data/blog.en.json";

export function GET(context: APIContext) {
  const site = context.site ?? new URL(config.site.base_url);

  return rss({
    title: "Ariel Ivan Diaz — Blog",
    description:
      "Articles on frontend development, architecture, and modern web standards.",
    site: String(site),
    items: blogEn.posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: new Date(post.datePublished),
      link: `/en/blog/${post.slug}`,
      content: post.contentHtml,
      categories: post.tags.map((t) => t.label),
      author: post.author.name,
    })),
    customData: `<language>en</language>`,
  });
}
