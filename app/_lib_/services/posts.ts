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
  return allPosts.filter((post) => !post.draft);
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
    const currentIndex = posts.findIndex((post) => post.slug === slug);

    if (currentIndex === -1) return null;

    const post = posts[currentIndex];
    const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
    const nextPost =
      currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

    return { post, prevPost, nextPost };
  } catch (error) {
    console.error("Error getting post by slug:", slug, error);
    return null;
  }
}
