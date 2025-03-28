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
    "flex items-center justify-between gap-8 rounded-lg border p-3 transition-colors duration-300 ease-in-out";
  const cardHoverClasses =
    "hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg";
  const cardActiveClasses = "active:bg-blue-200 active:shadow-inner"; // Стили для активного состояния (тап)

  const lightBackgroundClasses = index % 2 === 0 ? "bg-gray-100" : "bg-white";

  const titleClasses =
    "mb-2 text-xl font-semibold text-gray-800 transition-colors duration-300";
  const titleLinkClasses =
    "text-gray-800 hover:text-blue-600 underline decoration-gray-300 hover:decoration-blue-600";

  const metaClasses = "mb-1 flex items-center space-x-2 text-sm text-gray-500";
  const tagClasses =
    "rounded-full bg-blue-50 px-2 py-1 text-xs whitespace-nowrap";

  return (
    <>
      <div
        className={clsx(
          cardBaseClasses,
          cardHoverClasses,
          cardActiveClasses,
          lightBackgroundClasses,
        )}
      >
        {post.category && <CategoryIcon category={post.category as Category} />}
        <div className="flex-1">
          <h2 className={titleClasses}>
            <Link
              href={post.path}
              className={titleLinkClasses}
              title={post.title}
            >
              {index + 1}. {post.title}
            </Link>
          </h2>
          <div className={clsx(metaClasses)}>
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
      </div>
    </>
  );
};
