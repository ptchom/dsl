import { ChevronRightIcon, HomeIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { FC } from "react";

import { Post } from "@/app/_lib_/types";

interface PageBreadcrumbsProps {
  post: Post;
  className?: string;
}

export const PageBreadcrumbs: FC<PageBreadcrumbsProps> = ({
  post,
  className = "",
}) => {
  const normalizeCategory = (category: string) =>
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

  return (
    <nav className={`mt-2 ml-2 ${className}`}>
      <ol className="flex items-center space-x-2 text-sm text-neutral-600 dark:text-neutral-300">
        {/* Home link */}
        <li className="flex items-center">
          <Link
            href="/public"
            title="Главная"
            className="flex items-baseline transition-colors hover:text-neutral-800 dark:hover:text-neutral-100"
          >
            <HomeIcon className="relative top-[-1px] mr-1 h-4 w-4" />
          </Link>
        </li>

        {/* Category link */}
        {post.category && (
          <>
            <li>
              <ChevronRightIcon className="h-4 w-4 text-neutral-400 dark:text-neutral-500" />
            </li>
            <li className="flex items-center">
              <Link
                href={`/${post.category.toLowerCase()}`}
                title={`Все статьи в разделе ${normalizeCategory(post.category)}`}
                className="transition-colors hover:text-neutral-800 dark:hover:text-neutral-100"
              >
                {normalizeCategory(post.category)}
              </Link>
            </li>
          </>
        )}

        {/* Category level */}

        {post.level && post.category && (
          <>
            <li>
              <ChevronRightIcon className="h-4 w-4 text-neutral-400 dark:text-neutral-500" />
            </li>
            <li className="flex items-center">
              <Link
                href={`/${post.category.toLowerCase()}/${post.level.toLowerCase()}`}
                title={`Все статьи в разделе ${normalizeCategory(post.category + " " + post.level)}`}
                className="transition-colors hover:text-neutral-800 dark:hover:text-neutral-100"
              >
                {normalizeCategory(post.category + " " + post.level)}
              </Link>
            </li>
          </>
        )}

        {/* Current post */}
        <li className="flex items-center">
          <ChevronRightIcon className="mr-1 h-4 w-4 text-neutral-400 dark:text-neutral-500" />
          <span
            className="font-medium text-neutral-700 dark:text-neutral-200"
            title={post.subtitle}
          >
            {post.title}
          </span>
        </li>
      </ol>
    </nav>
  );
};
