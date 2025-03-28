import { MetadataRoute } from "next";

import { mainUrl } from "@/app/_config_/config";
import { getPublishedPosts } from "@/app/_lib_/services";
import { Post } from "@/app/_lib_/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rawData: Post[] = await getPublishedPosts();
  const data: Post[] = rawData.filter((item) => item !== null) as Post[];

  // Формируем URL с помощью корректного объединения
  const contentMap = data.map((article) => {
    const postUrl = new URL(article.path, mainUrl).toString(); // Без двойных слэшей
    return {
      url: postUrl,
      lastModified: article.date || new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 1,
    };
  });

  // Статические маршруты
  const staticMap = [
    {
      url: new URL("", mainUrl).toString(), // Главная страница
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("contact", mainUrl).toString(), // Страница "Контакты"
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];

  // Объединяем массивы
  return [...staticMap, ...contentMap] as MetadataRoute.Sitemap;
}
