import { getPublishedPosts } from "@/app/_lib_/services/posts";
import { TagElement, Post } from "@/app/_lib_/types";

export async function getTags(): Promise<TagElement[]> {
  const allPosts = await getPublishedPosts();

  // Create a map to store tags and their associated article slugs
  const tagMap = new Map<string, Set<string>>();

  // Iterate through all posts and collect tags
  allPosts.forEach((post: Post) => {
    if (post.tags) {
      post.tags.forEach((tag) => {
        if (!tagMap.has(tag)) {
          tagMap.set(tag, new Set<string>());
        }
        tagMap.get(tag)?.add(post.slug);
      });
    }
  });

  // Convert map to array of TagElements
  const tags: TagElement[] = Array.from(tagMap).map(([tag, slugs]) => ({
    tag,
    articleSlugs: Array.from(slugs),
  }));

  // Sort tags alphabetically
  return tags.sort((a, b) => a.tag.localeCompare(b.tag));
}

export async function getTagByName(
  tagName: string,
): Promise<TagElement | null> {
  try {
    const tags = await getTags();

    // Декодируем тег перед поиском
    const decodedTagName = decodeURIComponent(tagName);

    // Находим тег с данным именем
    const tag = tags.find((t) => t.tag === decodedTagName);

    return tag || null;
  } catch (error) {
    console.error("Error getting tag by name:", tagName, error);
    return null;
  }
}

export async function getPostsByTag(tagName: string): Promise<Post[]> {
  try {
    const allPosts = await getPublishedPosts();
    const decodedTagName = decodeURIComponent(tagName);

    const postsWithTag = allPosts.filter((post) =>
      post.tags?.includes(decodedTagName),
    );

    return postsWithTag;
  } catch (error) {
    console.error(`Error getting posts by tag "${tagName}":`, error);
    return [];
  }
}
