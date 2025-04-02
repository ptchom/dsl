import { CalendarIcon, FolderIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

import { formatCompactDate } from "@/app/_lib_/services";
import { Post } from "@/app/_lib_/types";

export const SearchResults = ({ posts }: { posts: Post[] }) => {
  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 shadow-sm transition-colors dark:border-gray-700 dark:shadow-gray-900/30">
      <table className="w-full table-auto">
        <thead className="dark:bg-gray-750 bg-gray-100 text-gray-700 transition-colors dark:bg-gray-600 dark:text-gray-300">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Превью</th>
            <th className="px-4 py-3 text-left font-medium">Раздел</th>
            <th className="px-4 py-3 text-left font-medium">Дата</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {posts.map((post, index) => {
            console.log(`post.date для элемента ${index}:`, post.date);
            return (
              <tr
                key={post.slug}
                className={` ${
                  index % 2 === 0
                    ? "bg-white dark:bg-gray-800"
                    : "bg-gray-50 dark:bg-gray-600"
                } transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-800/30`}
              >
                <td className="px-4 py-3">
                  <Link
                    href={post.path}
                    className="font-semibold text-gray-900 transition-colors hover:text-indigo-600 hover:underline dark:text-gray-100 dark:hover:text-indigo-400"
                  >
                    {post.title}
                  </Link>
                  {post.announce && (
                    <p className="mt-1 line-clamp-2 text-sm text-gray-500 dark:text-gray-400">
                      {post.announce}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <FolderIcon className="mr-1.5 h-4 w-4 flex-shrink-0" />

                    <span>
                      {post.category && (
                        <Link
                          href={`/${post.category.toLowerCase()}`}
                          title={`Все статьи в разделе ${post.category}`}
                          className="transition-colors hover:text-neutral-800 dark:hover:text-neutral-100"
                        >
                          {post.category}
                        </Link>
                      )}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center">
                    <CalendarIcon className="mr-1.5 h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">
                      {post.date && (
                        <span className="text-sm">
                          {new Date(post.date).toLocaleDateString("ru-RU", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "2-digit",
                          })}
                        </span>
                      )}
                    </span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
