"use client";
import { Post } from "@/app/_lib_/types";

import { SearchUI } from "./search-ui";
import { useSearch } from "./use-search";

type SearchProps = {
  initialPosts: Post[];
};

export function SearchComponent({ initialPosts }: SearchProps) {
  const { query, hasSearched, filteredPosts, handleSearch, resetSearch } =
    useSearch(initialPosts);

  return (
    <SearchUI
      query={query}
      hasSearched={hasSearched}
      filteredPosts={filteredPosts}
      onSearchChange={handleSearch}
      onResetSearch={resetSearch}
    />
  );
}
