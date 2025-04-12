import fs from "fs/promises";

import { CONTENT_DIRECTORY } from "@/app/_config_";
import { getFilesRecursively } from "@/app/_lib_/services/file-utils";
import { rowMDDataToJson } from "@/app/_lib_/services/md-to-json";
import { Post } from "@/app/_lib_/types";

/**
 * Returns all posts from Markdown files
 */
export async function getAllPosts(): Promise<Post[]> {
  try {
    // Check if the directory exists asynchronously
    await fs.access(CONTENT_DIRECTORY);

    const files = getFilesRecursively(CONTENT_DIRECTORY); // Ensure this is async
    const posts: Post[] = [];

    for (const file of files) {
      const content = await fs.readFile(file, "utf-8");

      // Use the rowMDDataToJson function to parse the markdown content and metadata
      // await the result since it now returns a Promise
      const post = await rowMDDataToJson(content);

      // If the post is valid, add it to the posts array
      if (post && postIsValid(post)) {
        posts.push(post);
      }
    }

    return posts;
  } catch (error) {
    console.error("Error getting posts:", error);
    return [];
  }
}

/**
 * Validates a post to ensure it has required fields
 */
function postIsValid(post: Post): boolean {
  return !!(post.slug && post.title && post.content);
}

/**
 * Returns only published posts (non-draft)
 */
export async function getPublishedPosts(): Promise<Post[]> {
  const allPosts = await getAllPosts();
  return allPosts
    .filter((post) => !post.draft)
    .sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0));
}

/**
 * Returns a post by its slug
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const posts = await getAllPosts();
    const post = posts.find((post) => post.slug === slug);
    return post ? post : null;
  } catch (error) {
    console.error("Error getting post by slug:", slug, error);
    return null;
  }
}

/**
 * Returns a post with navigation links to previous and next posts
 * @param slug - The slug of the current post
 * @returns Object containing the current post and navigation information
 */
export async function getPostWithNavigation(slug: string) {
  try {
    const posts = await getPublishedPosts();

    // 1. Найти текущий пост
    const currentPost = posts.find((post) => post.slug === slug);
    if (!currentPost) return null;

    // 2. Фильтровать посты по принадлежности к той же группе
    const sameGroupPosts = posts.filter(
      (post) =>
        post.category === currentPost.category &&
        post.contentType === currentPost.contentType &&
        post.level === currentPost.level &&
        post.specialName === currentPost.specialName,
    );

    // 3. Найти индекс текущего поста в отсортированной группе
    const index = sameGroupPosts.findIndex((post) => post.slug === slug);

    // 4. Получить соседние посты
    const prevPost = index > 0 ? sameGroupPosts[index - 1] : null;
    const nextPost =
      index < sameGroupPosts.length - 1 ? sameGroupPosts[index + 1] : null;

    return {
      post: currentPost,
      prevPost,
      nextPost,
    };
  } catch (error) {
    console.error("Error getting post with navigation by slug:", slug, error);
    return null;
  }
}
