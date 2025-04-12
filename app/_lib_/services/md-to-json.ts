import matter from "gray-matter";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

import { Post } from "@/app/_lib_/types";

import { ThemeEnum } from "@/app/_lib_/types/theme.type";

import {
  formatPostDate,
  processMarkdownImages,
  getPostUrl,
  getAnnounce,
} from "./";

/**
 * Converts markdown data into an Article with HTML content using remark/rehype
 * @param src - The raw Markdown source
 * @returns An Article object containing the parsed metadata and HTML content, or null if there was an error
 */
export const rowMDDataToJson = async (src: string): Promise<Post | null> => {
  try {
    // Parse the front matter and content using gray-matter
    const srcWithNewImages = processMarkdownImages(src);
    const parsedContent = matter(srcWithNewImages);
    const metaData = parsedContent.data;

    // Process the date using the new formatPostDate function
    const formattedDate = formatPostDate(metaData.date);

    // Process markdown content to HTML using remark/rehype with GFM support for tables
    const processor = unified()
      .use(remarkGfm)
      .use(remarkParse, {
        commonmark: true,
        pedantic: false,
      })
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypePrettyCode, {
        theme: ThemeEnum.ROSE_PINE_DAWN,
        keepBackground: true,
      })
      // .use(remarkToc, { heading: "Table of Contents" })
      // .use(rehypeSlug)
      // .use(rehypeAutolinkHeadings)
      // .use(rehypeExternalLinks, { target: "_blank" })
      .use(rehypeStringify, { allowDangerousHtml: true });

    const result = await processor.process(parsedContent.content);
    // console.log(result); // Выведите результат на каждом шаге

    const content = String(result);

    // Генерируем анонс статьи
    const announce = getAnnounce(content);

    const category = metaData.category?.toLowerCase();
    const slug = metaData.slug || "";
    const path = getPostUrl(
      slug,
      category,
      metaData.level,
      metaData.contentType,
      metaData.specialName,
    );
    const images = metaData.images || [];
    return {
      ...metaData,
      date: formattedDate,
      content,
      announce,
      category,
      images,
      slug,
      path,
      title: metaData.title || "",
    };
  } catch (error) {
    console.error(`Error parsing markdown data: ${error}`);
    return null;
  }
};
