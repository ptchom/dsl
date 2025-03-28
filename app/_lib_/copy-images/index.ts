import fs from "fs";
import path from "path";

import matter from "gray-matter";

function copyArticleImages(contentSrcDir: string, publicImagesDir: string) {
  // Рекурсивный обход всех поддиректорий
  function traverseDirectory(dir: string) {
    const files = fs.readdirSync(dir);

    files.forEach((file) => {
      const fullPath = path.join(dir, file);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        // Рекурсивный вызов для поддиректорий
        traverseDirectory(fullPath);
      } else if (path.extname(file) === ".md") {
        // Нашли markdown-файл
        processMarkdownFile(fullPath);
      }
    });
  }

  function processMarkdownFile(mdFilePath: string) {
    try {
      // Читаем содержимое markdown-файла
      const fileContents = fs.readFileSync(mdFilePath, "utf8");
      const { data } = matter(fileContents);

      // Проверяем наличие slug
      if (!data.slug) {
        console.warn(`No slug found in ${mdFilePath}`);
        return;
      }

      const articleDir = path.dirname(mdFilePath);
      const targetImagesDir = path.join(publicImagesDir, data.slug);

      // Определяем изображения в директории
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".webp",
        ".svg",
      ];
      const images = fs
        .readdirSync(articleDir)
        .filter((file) =>
          imageExtensions.includes(path.extname(file).toLowerCase()),
        );

      // Копируем только если есть изображения
      if (images.length > 0) {
        // Создаем директорию для изображений
        if (!fs.existsSync(targetImagesDir)) {
          fs.mkdirSync(targetImagesDir, { recursive: true });
        }

        images.forEach((file) => {
          const sourcePath = path.join(articleDir, file);
          const targetPath = path.join(targetImagesDir, file);

          // Проверяем, существует ли уже файл
          if (!fs.existsSync(targetPath)) {
            fs.copyFileSync(sourcePath, targetPath);
            console.log(`Copied: ${file} to ${targetPath}`);
          } else {
            console.log(`Skipped: ${file} already exists`);
          }
        });
      }
    } catch (error) {
      console.error(`Error processing ${mdFilePath}:`, error);
    }
  }

  // Начинаем обход с корневой директории контента
  traverseDirectory(contentSrcDir);
}

// Использование
const CONTENT_SRC_DIR = "../../__content_src";
const PUBLIC_IMAGES_DIR = "../../public/images";

copyArticleImages(CONTENT_SRC_DIR, PUBLIC_IMAGES_DIR);
