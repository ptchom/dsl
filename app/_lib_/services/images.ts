import matter from "gray-matter";

export function processMarkdownImages(markdownText: string): string {
  // Парсим markdown с фронтматтером
  const parsed = matter(markdownText);
  const { data: metaData, content } = parsed;

  // Проверяем наличие slug
  if (!metaData.slug) {
    // console.warn("No slug found for processing images");
    return markdownText;
  }

  // Обработка изображений в метаданных
  const processImages = (images: string | string[] | undefined) => {
    if (!images) return undefined;
    const imgArray = Array.isArray(images) ? images : [images];
    return imgArray.map((img) =>
      img.startsWith("/images/") ? img : `/images/${metaData.slug}/${img}`,
    );
  };

  // Обновляем изображения в метаданных если есть
  const processedImages = processImages(metaData.images);
  if (processedImages) {
    metaData.images = processedImages;
  }

  // Заменяем пути изображений в контенте
  const processedContent = content.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    (match, altText, imagePath) => {
      // Если путь уже абсолютный - оставляем как есть
      if (imagePath.startsWith("/") || imagePath.startsWith("http")) {
        return match;
      }

      // Формируем новый путь
      const newImagePath = `/images/${metaData.slug}/${imagePath}`;
      return `![${altText}](${newImagePath})`;
    },
  );

  // Собираем обратно markdown с обновленными данными
  return matter.stringify({ content: processedContent }, metaData);
}
