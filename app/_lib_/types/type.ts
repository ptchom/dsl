export type FrontMatterData = {
  draft?: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  date?: string | Date;
  author?: string;
  category?: string;
  posttype?: PostType;
  level?: Level;
  tags?: string[];
  weight?: number;
  slug: string;
  images?: string | string[];
};

export type Post = FrontMatterData & {
  content: string;
  announce?: string;
  path: string;
};

export enum Category {
  Git = "git",
  JavaScript = "javascript",
  TypeScript = "typescript",
  Dart = "dart",
  Flutter = "flutter",
  Java = "java",
  ProjectManagement = "project-management",
  SEO = "seo",
  News = "news",
  Advertisement = "advertisement",
}
export enum Level {
  Basic = "basic",
  Intermediate = "intermediate",
  Advanced = "advanced",
  Expert = "expert",
}

export enum PostType {
  /**
   * Отдельный урок внутри курса.
   * Пример: "Урок 1: Основы Dart".
   */
  Lesson = "lesson",

  /**
   * Обычная статья с теоретическим материалом, разбором темы.
   * Пример: "Что такое ООП?" или "Как работает HTTP?"
   */
  Article = "article",

  /**
   * Новостные публикации – изменения в платформе, выход новых версий технологий, важные события.
   * Пример: "Вышел Flutter 4.0!" или "Обновление курса по React".
   */
  News = "news",

  /**
   * Пошаговые руководства, инструкции.
   * Пример: "Как создать REST API на NestJS" или "Установка Flutter на macOS".
   */
  Tutorial = "tutorial",

  /**
   * Разбор реальных кейсов, практические примеры.
   * Пример: "Как мы ускорили рендеринг страниц на 30%".
   */
  CaseStudy = "case_study",

  /**
   * Раздел с ответами на частые вопросы.
   * Пример: "Как работает лицензия на курс?" или "Можно ли скачать материалы?"
   */
  FAQ = "faq",

  /**
   * Глоссарий терминов – объяснение ключевых понятий.
   * Пример: "Что такое State Management?" или "Определение SOLID-принципов".
   */
  Glossary = "glossary",

  /**
   * Тест или викторина для проверки знаний.
   * Пример: "Тест по основам TypeScript".
   */
  Quiz = "quiz",

  /**
   * Интервью с экспертами в индустрии.
   * Пример: "Беседа с разработчиком JetBrains".
   */
  Interview = "interview",
}

export type TagElement = {
  tag: string; // Оригинальный тег (например, "Программирование")
  articleSlugs: string[];
};
