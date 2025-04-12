import { ContentType, Level } from "./";

export type FrontMatterData = {
  draft?: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  date?: string | Date;
  author?: string;
  category?: string;
  contentType?: ContentType;
  level?: Level;
  tags?: string[];
  specialName?: string;
  weight?: number;
  slug: string;
  images?: string | string[];
};

export type Post = FrontMatterData & {
  content: string;
  announce?: string;
  path: string;
  // date: string | Date;
};

export type TagElement = {
  tag: string; // Оригинальный тег (например, "Программирование")
  articleSlugs: string[];
  // TODO
  // надо добавить не slug а массив статей, которые в таге. Ну как минимум тайтл, description и path
};
