import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

import { twMerge } from "tailwind-merge";

import { formatCompactDate } from "@/app/_lib_/services";
import { Category, Post } from "@/app/_lib_/types";
import { CategoryIcon } from "@/app/components/features/category_icon";

interface AnnounceCardProps {
  post: Post;
  index: number;
}

export const AnnounceCard: FC<AnnounceCardProps> = ({ post, index }) => (
  <Link
    href={post.path}
    className={twMerge(
      "transform items-center justify-between gap-8 rounded-lg border p-3 hover:shadow-lg",
      "border-gray-200 hover:border-blue-300 hover:bg-blue-100 dark:border-gray-700 dark:hover:border-blue-500 dark:hover:bg-blue-900/30",
      "transition-all duration-300 ease-in-out hover:-translate-y-1",
      "flex flex-col sm:flex-row",
      ` ${
        index % 2 === 0
          ? "bg-gray-100 dark:bg-gray-800"
          : "bg-white dark:bg-gray-900"
      }`,
    )}
  >
    {/*{post.category && <CategoryIcon category={post.category as Category} />}*/}
    {post.images && post.images[0] && (
      <Image
        src={post.images[0]}
        alt={post.title}
        width="150"
        height="150"
        // fill={true}
        // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="m-1 w-300 max-w-fit border border-amber-300 p-1 md:w-100"
        placeholder="empty"
      />
    )}
    <div className="flex-1">
      <h2 className="mb-2 text-xl font-semibold text-gray-800 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400">
        {index + 1}. {post.title}
      </h2>
      <div className="mb-1 flex flex-col gap-2 text-sm text-gray-600 sm:flex-row dark:text-gray-300">
        {post.date && <span>{formatCompactDate(post.date)}</span>}
        {post.tags && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, tagIndex) => (
              <span
                key={`${index}-${tagIndex}`}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-800 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="text-gray-700 dark:text-gray-300">
        {post.description || "Learn something new today!"}
      </div>
    </div>
  </Link>
);
