import Link from "next/link";

import { getTags } from "@/app/_lib_/services";

export default async function Tags() {
  const tags = await getTags();

  return (
    <div className="container mx-auto px-4">
      <h2 className="mb-8 text-4xl font-bold text-yellow-500 dark:text-yellow-400">
        Разделы и теги сайта{" "}
      </h2>
      <div className="flex flex-wrap gap-4">
        {tags.map((tag) => (
          <div
            key={tag.tag}
            className="flex items-center justify-center rounded-full bg-blue-100 px-6 py-3 text-lg text-blue-800 transition hover:bg-blue-200 dark:bg-blue-700 dark:text-blue-100 hover:dark:bg-blue-600"
          >
            <Link
              href={`/tags/${tag.tag}`}
              className="font-semibold hover:text-blue-500 hover:underline dark:hover:text-blue-400"
            >
              {tag.tag}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
