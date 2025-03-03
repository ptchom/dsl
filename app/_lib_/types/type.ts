export type FrontMatterData = {
  draft?: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  date?: string;
  author?: string;
  category?: string;
  tags?: string[];
  weight?: number;
  slug: string;
  images?: string | string[];
};

export type Article = FrontMatterData & {
  content: string;
  announce: string;
  path: string;
};
