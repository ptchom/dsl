import { UserIcon, CalendarIcon, TagIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { FC } from "react";

import { twMerge } from "tailwind-merge";

import { formatCompactDate } from "@/app/_lib_/services";
import { Post } from "@/app/_lib_/types/type";

interface PostTechnicalBlockProps {
  post: Post;
  className?: string;
}

export const PostTechnicalBlock: FC<PostTechnicalBlockProps> = ({
  post,
  className = "",
}) => {
  return (
    <div
      className={`mb-4 flex flex-wrap items-center justify-around gap-6 rounded-lg border border-neutral-300 bg-neutral-50 p-3 text-sm text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 ${className}`}
    >
      {post.date && (
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-neutral-500 dark:text-neutral-400" />
          <span>{formatCompactDate(post.date)}</span>
        </div>
      )}

      {post.author && (
        <div className="flex items-center gap-2">
          <UserIcon className="h-5 w-5 text-neutral-500 dark:text-neutral-400" />
          <span>{post.author}</span>
        </div>
      )}

      {post.tags && post.tags.length > 0 && (
        <div className="flex items-center gap-2">
          <TagIcon className="h-5 w-5 text-neutral-500 dark:text-neutral-400" />
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <Link
                key={index}
                className={twMerge(
                  "rounded-full px-3 py-1 text-xs font-medium",
                  "dark:bg-neutral-700 dark:text-neutral-200 hover:dark:bg-neutral-500",
                  "bg-neutral-100 text-neutral-700 hover:bg-neutral-300",
                )}
                href={`/tags/${tag}`}
                title={`Все статьи под тегом - ${tag}`}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
