// app/search/search-ui.tsx
"use client";

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

import { Post } from "@/app/_lib_/types";
import { SearchResults } from "@/app/search/search-result-ui";

type SearchUIProps = {
  query: string;
  hasSearched: boolean;
  filteredPosts: Post[];
  onSearchChange: (term: string) => void;
  onResetSearch: () => void;
};

export function SearchUI({
  query,
  hasSearched,
  filteredPosts,
  onSearchChange,
  onResetSearch,
}: SearchUIProps) {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-md transition-colors dark:bg-gray-800 dark:shadow-gray-900/30">
      <div className="dark:to-gray-750 relative bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <MagnifyingGlassIcon className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
        </div>
        <input
          type="text"
          placeholder="Поиск по заголовкам и содержимому..."
          onChange={(e) => onSearchChange(e.target.value)}
          defaultValue={query}
          className="block w-full border-0 bg-transparent py-3 pr-10 pl-10 text-gray-900 placeholder-gray-500 transition-colors focus:ring-2 focus:ring-indigo-500 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:ring-indigo-400"
        />
        {query && (
          <button
            onClick={onResetSearch}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 transition-colors hover:text-indigo-600 dark:text-gray-500 dark:hover:text-indigo-400"
            aria-label="Очистить поиск"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      {!hasSearched || query.length < 3 ? (
        <div className="bg-white p-8 text-center text-gray-800 shadow-2xl ring-1 ring-gray-100 transition-colors dark:bg-gray-700 dark:text-gray-200">
          <div className="flex flex-col items-center justify-center space-y-2">
            <p className="">Начните поиск, чтобы увидеть результаты</p>
            <p className="text-sm text-gray-400 dark:text-gray-500">
              Для поиска необходимо минимум три символа
            </p>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-gray-100 transition-colors dark:divide-gray-700">
          {filteredPosts.length > 0 ? (
            <ul className="divide-y divide-gray-100 dark:divide-gray-700">
              <SearchResults posts={filteredPosts} />
            </ul>
          ) : (
            <div className="dark:bg-gray-850 bg-gray-50 p-8 text-center transition-colors dark:bg-gray-500">
              <p className="text-indigo-600 dark:text-yellow-500">
                По вашему запросу ничего не найдено
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
