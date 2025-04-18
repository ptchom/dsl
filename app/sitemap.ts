import { MetadataRoute } from "next";

import { mainUrl } from "@/app/_config_/config";
import { getPublishedPosts, getTags } from "@/app/_lib_/services";
import { Post, TagElement } from "@/app/_lib_/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rawDataPosts = await getPublishedPosts();
  const rawDataTags = await getTags();

  const posts: Post[] = rawDataPosts.filter((item) => item !== null);
  const tags: TagElement[] = rawDataTags.filter((item) => item !== null);

  // Посты
  const contentMap = posts.map((article) => {
    const articleUrl = new URL(article.path, mainUrl).toString();
    return {
      url: articleUrl,
      lastModified: article.date || new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 1,
    };
  });

  // Теги
  const tagMap = tags.map((tag) => {
    const encodedTag = encodeURIComponent(tag.tag);
    const tagUrl = new URL(`tags/${encodedTag}`, mainUrl).toString();
    return {
      url: tagUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.7,
    };
  });

  // Статические страницы
  const staticMap = [
    {
      url: new URL("", mainUrl).toString(),
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("contact", mainUrl).toString(),
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];

  return [...staticMap, ...contentMap, ...tagMap] as MetadataRoute.Sitemap;
}
