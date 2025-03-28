/**
 * Generates an announcement (short preview) from HTML content.
 * @param content - HTML content as a string
 * @param limit - Maximum number of characters for the announcement (default 400)
 * @returns Truncated version of content, ending with a complete sentence
 */
export const getAnnounce = (content: string, limit: number = 400): string => {
  // Check if content is empty
  if (!content) return "";

  // Extract paragraphs from HTML content
  const paragraphRegex = /<p[^>]*>([\s\S]*?)<\/p>/g;
  const paragraphs = Array.from(content.matchAll(paragraphRegex))
    .map((match) => cleanHtmlContent(match[1]))
    .filter((p) => p.length > 0); // Remove empty paragraphs

  // If no paragraphs found, try to extract text without p tags
  if (!paragraphs.length) {
    const textContent = cleanHtmlContent(content);
    if (!textContent) return "";
    return truncateText(textContent, limit);
  }

  // Join all paragraphs into one string and truncate
  const cleanContent = paragraphs.join(" ");
  return truncateText(cleanContent, limit);
};

/**
 * Cleans HTML content by removing tags and normalizing spaces
 * @param html HTML content to clean
 * @returns Clean text without HTML tags
 */
const cleanHtmlContent = (html: string): string => {
  return html
    .replace(/<[^>]+>/g, " ") // Replace all HTML tags with space
    .replace(/&nbsp;/g, " ") // Replace non-breaking spaces
    .replace(/&lt;/g, "<") // Replace HTML entity for <
    .replace(/&gt;/g, ">") // Replace HTML entity for >
    .replace(/&amp;/g, "&") // Replace HTML entity for &
    .replace(/&quot;/g, '"') // Replace HTML entity for "
    .replace(/&#39;/g, "'") // Replace HTML entity for '
    .replace(/\s+/g, " ") // Normalize spaces (collapse multiple into one)
    .trim(); // Remove spaces from edges
};

/**
 * Helper function to truncate text at sentence boundary
 * @param text Text to truncate
 * @param limit Maximum character limit
 * @returns Truncated text ending with a complete sentence when possible
 */
const truncateText = (text: string, limit: number): string => {
  if (text.length <= limit) return text;

  // Define the portion of text within the limit
  const textToCheck = text.substring(0, limit + 1);

  // Use regex to find sentence boundaries
  // This regex looks for: period, exclamation, or question mark, followed by a space or end of string
  // and not preceded by common abbreviations or numbers
  const sentenceRegex =
    /[.!?](?=\s|$)(?<!\s[A-Za-z]\.)(?<!\d\.)(?<!etc\.)(?<!др\.)(?<!т\.д\.)(?<!т\.п\.)(?<!т\.е\.)/g;

  // Find all sentence boundaries
  const matches = Array.from(textToCheck.matchAll(sentenceRegex));

  if (matches.length > 0) {
    // Get the position of the last sentence boundary
    const lastMatch = matches[matches.length - 1];
    const endPos = lastMatch.index !== undefined ? lastMatch.index + 1 : -1; // +1 to include the punctuation

    if (endPos > 0) {
      return text.substring(0, endPos);
    }
  }

  // If no sentence boundary found, look for word boundary
  const lastSpacePos = textToCheck.lastIndexOf(" ");
  if (lastSpacePos > 0) {
    return text.substring(0, lastSpacePos) + "...";
  }

  // If all else fails, just truncate at the limit
  return text.substring(0, limit) + "...";
};
