import Link from "next/link";
import { FC } from "react";

import { formatCompactDate } from "@/app/_lib_/services";
import { Category, Post } from "@/app/_lib_/types";
import { CategoryIcon } from "@/app/features/category_icon";

interface AnnounceCardProps {
  post: Post;
  index: number;
}

export const AnnounceCard: FC<AnnounceCardProps> = ({ post, index }) => (
  <Link
    href={post.path}
    className={`flex transform items-center justify-between gap-8 rounded-lg border border-gray-100 p-3 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg ${index % 2 === 0 ? "bg-gray-100" : "bg-white"}`}
  >
    {post.category && <CategoryIcon category={post.category as Category} />}
    <div className="flex-1">
      <h2 className="mb-2 text-xl font-semibold text-gray-800 hover:text-blue-600">
        {index + 1}. {post.title}
      </h2>
      <div className="mb-1 flex flex-col gap-2 text-sm text-gray-500 sm:flex-row">
        {post.date && <span>{formatCompactDate(post.date)}</span>}
        {post.tags && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, tagIndex) => (
              <span
                key={`${index}-${tagIndex}`}
                className="rounded-full bg-blue-50 px-2 py-1 text-xs whitespace-nowrap"
              >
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
