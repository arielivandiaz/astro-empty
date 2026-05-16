import { OGImageRoute } from "astro-og-canvas";
import blogEn from "@/data/blog.en.json";
import blogEs from "@/data/blog.es.json";

const pages: Record<string, { title: string; description: string }> = {};

for (const post of blogEn.posts) {
  pages[`en/blog/${post.slug}`] = {
    title: post.title,
    description: post.description,
  };
}

for (const post of blogEs.posts) {
  pages[`es/blog/${post.slug}`] = {
    title: post.title,
    description: post.description,
  };
}

export const { getStaticPaths, GET } = await OGImageRoute({
  param: "route",
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [[36, 118, 255], [13, 63, 204], [6, 26, 110]],
    border: {
      color: [255, 255, 255],
      width: 20,
      side: "inline-start",
    },
    font: {
      title: {
        color: [255, 255, 255],
        size: 64,
        weight: "ExtraBold",
        lineHeight: 1.1,
      },
      description: {
        color: [200, 215, 255],
        size: 32,
        weight: "Normal",
        lineHeight: 1.5,
      },
    },
    padding: 80,
  }),
});
