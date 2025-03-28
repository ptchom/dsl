import clsx from "clsx";
import Link from "next/link";
import { FC } from "react";

import { formatCompactDate } from "@/app/_lib_/services";
import { Category, Post } from "@/app/_lib_/types";
import { CategoryIcon } from "@/app/features/category_icon";

interface AnnounceCardProps {
  post: Post;
  index: number;
}

export const AnnounceCard: FC<AnnounceCardProps> = ({ post, index }) => {
  const cardBaseClasses =
    "flex items-center justify-between gap-8 rounded-lg border p-3 transition-all duration-300 ease-in-out";
  const hoverClasses =
    "hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg";
  const darkModeClasses = "dark:bg-gray-900 dark:text-gray-200";
  const lightBackgroundClasses = index % 2 === 0 ? "bg-gray-100" : "bg-white";

  const titleClasses =
    "mb-2 text-xl font-semibold text-gray-800 hover:text-blue-600";
  const metaClasses = "mb-1 flex items-center space-x-2 text-sm text-gray-500";
  const tagClasses =
    "rounded-full bg-blue-50 px-2 py-1 text-xs whitespace-nowrap";

  return (
    <Link
      href={post.path}
      className={clsx(
        cardBaseClasses,
        hoverClasses,
        darkModeClasses,
        lightBackgroundClasses,
      )}
    >
      {post.category && <CategoryIcon category={post.category as Category} />}
      <div>
        <h2 className={titleClasses}>
          {index + 1}. {post.title}
        </h2>
        <div className={metaClasses}>
          {post.date && <span>{formatCompactDate(post.date)}</span>}
          {post.tags && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, tagIndex) => (
                <span key={`${index}-${tagIndex}`} className={tagClasses}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <div>{post.description || "Learn something new today!"}</div>
      </div>
    </Link>
  );
};
