import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import config from "@/config/config.json";
import blogEs from "@/data/blog.es.json";

export function GET(context: APIContext) {
  const site = context.site ?? new URL(config.site.base_url);

  return rss({
    title: "Ariel Ivan Diaz — Blog",
    description:
      "Artículos sobre desarrollo frontend, arquitectura y estándares web modernos.",
    site: String(site),
    items: blogEs.posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: new Date(post.datePublished),
      link: `/es/blog/${post.slug}`,
      content: post.contentHtml,
      categories: post.tags.map((t) => t.label),
      author: post.author.name,
    })),
    customData: `<language>es</language>`,
  });
}
