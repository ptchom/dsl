import Link from "next/link";

import { twMerge } from "tailwind-merge";

import { getTags } from "@/app/_lib_/services";

export default async function Tags() {
  const tags = await getTags();

  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="mb-8 text-4xl font-bold text-yellow-500 dark:text-yellow-400">
        Разделы и теги сайта
      </h2>
      <div
        className={twMerge(
          "bg-white dark:bg-gray-900",
          "flex flex-wrap gap-3 rounded-xl p-6 shadow-md dark:shadow-lg",
        )}
      >
        {tags.map((tag) => (
          <Link
            key={tag.tag}
            href={`/tags/${tag.tag}`}
            className={twMerge(
              "rounded-full px-4 py-2 text-base font-medium transition hover:scale-105",
              "bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-800 dark:text-blue-100 dark:hover:bg-blue-700",
            )}
            style={{
              transform: `rotate(${(Math.random() - 0.5) * 2}deg)`,
            }}
          >
            {tag.tag}
          </Link>
        ))}
      </div>
    </div>
  );
}
