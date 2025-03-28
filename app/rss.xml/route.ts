import { NextResponse } from "next/server";

import { mainUrl } from "@/app/_config_";
import { getPublishedPosts } from "@/app/_lib_/services";

const maxPosts = 10;

export async function GET() {
  try {
    const posts = await getPublishedPosts();

    const sortedPosts = posts
      .filter((post) => post.date) // Убираем посты без даты
      .sort(
        (a, b) =>
          new Date(b.date as string).getTime() -
          new Date(a.date as string).getTime(),
      );

    // Берём только последние maxPosts
    const latestPosts = sortedPosts.slice(0, maxPosts);

    const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Мой блог</title>
    <link>${mainUrl}</link>
    <description>Это RSS-лента</description>
    <language>ru-ru</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${mainUrl}/rss.xml" rel="self" type="application/rss+xml" />
    ${latestPosts
      .map((post) => {
        const pubDate = post.date
          ? new Date(post.date).toUTCString()
          : "Thu, 01 Jan 1970 00:00:00 GMT";
        return `
      <item>
        <title>${escapeXml(post.title)}</title>
        <link>${mainUrl}${post.path}</link>
        <guid isPermaLink="true">${mainUrl}${post.path}</guid>
        <description>${escapeXml(post.description || "Описание отсутствует")}</description>
        <pubDate>${pubDate}</pubDate>
      </item>`;
      })
      .join("")}
  </channel>
</rss>`;

    return new NextResponse(rssFeed, {
      headers: {
        "Content-Type": "application/xml; charset=UTF-8",
        "Cache-Control": "s-maxage=3600, stale-while-revalidate",
      },
    });
  } catch (error) {
    console.error("Error generating RSS feed:", error);
    return new NextResponse("Error generating RSS feed", { status: 500 });
  }
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
