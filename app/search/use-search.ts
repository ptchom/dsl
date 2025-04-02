// app/search/use-search.ts
"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";

import { Post } from "@/app/_lib_/types";

export const useSearch = (initialPosts: Post[]) => {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  const [query, setQuery] = useState(
    searchParams.get("query")?.toString() || "",
  );
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term && term.length >= 3) {
      params.set("query", term);
      setHasSearched(true);
    } else {
      params.delete("query");
      setHasSearched(false);
    }
    replace(`${pathname}?${params.toString()}`);
    setQuery(term);
  }, 300);

  const searchInContent = (post: Post, searchTerm: string): boolean => {
    const normalizedTerm = searchTerm.toLowerCase();

    // Поиск в заголовке
    const titleMatch = post.title.toLowerCase().includes(normalizedTerm);

    // Поиск в контенте (удаляем HTML теги для чистого поиска)
    const cleanContent = post.content
      .replace(/<[^>]+>/g, " ") // Удаляем HTML теги
      .replace(/&nbsp;/g, " ") // Заменяем неразрывные пробелы
      .replace(/\s+/g, " ") // Нормализуем пробелы
      .toLowerCase();

    const contentMatch = cleanContent.includes(normalizedTerm);

    // Поиск в анонсе, если есть
    const announceMatch = post.announce
      ? post.announce.toLowerCase().includes(normalizedTerm)
      : false;

    return titleMatch || contentMatch || announceMatch;
  };

  const filteredPosts =
    query.length >= 3
      ? initialPosts
          .filter((post) => searchInContent(post, query))
          .sort((a, b) => {
            // Приоритизируем совпадения в заголовке
            const aInTitle = a.title
              .toLowerCase()
              .includes(query.toLowerCase());
            const bInTitle = b.title
              .toLowerCase()
              .includes(query.toLowerCase());

            if (aInTitle && !bInTitle) return -1;
            if (!aInTitle && bInTitle) return 1;

            return 0;
          })
      : [];

  return {
    query,
    hasSearched,
    filteredPosts,
    handleSearch,
    resetSearch: () => handleSearch(""),
  };
};
