export function getPostUrl(
  slug: string,
  category: string,
  level: string,
  contentType: string,
  specialName: string,
): string {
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
    next: "/next-js/",
    /*marketing, pm and seo*/
    pm: "/project-management/",
    seo: "/seo/",
    /*others*/
    news: "/news/",
    "tips-and-tricks": "/tips-and-tricks/",
  };

  const basePath = categoryPaths[category || ""] || "/content/";
  /*example frontmate:
  level: "basic"
contentType: "lesson"*/

  // if contentType = lesson build path : `${basePath}${level}${slug}`
  if (contentType === "lesson") {
    return `${basePath}${level}/${slug}`;
  }
  if (specialName === "next-jamstack") {
    return `${basePath}jamstack/${slug}`;
  }

  return `${basePath}${slug}`;
}
