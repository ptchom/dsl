/**
 * Generates the URL for a post or advertisement.
 * @param slug - The slug of the post
 * @param category - The category of the post (реклама, статьи, рецепты)
 * @returns A string containing the URL for the given post
 */
export function getPostUrl(slug: string, category: string): string {
  // If the post is an advertisement, return its slug directly
  if (category === "реклама") {
    return slug;
  }

  // Handle other categories with predefined paths
  const categoryPaths: Record<string, string> = {
    /*languages*/
    dart: "/dart/",
    flutter: "/flutter/",
    git: "/git/",
    java: "/java/",
    js: "/javascript/",
    ts: "/typescript/",
    /*marketing, pm and seo*/
    pm: "/project-management/",
    seo: "/seo/",
    /*others*/
    news: "/news/",
  };

  const basePath = categoryPaths[category || ""] || "/content/";
  return `${basePath}${slug}`;
}
