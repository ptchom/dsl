import { UserIcon, CalendarIcon, TagIcon } from "@heroicons/react/24/solid";
import { FC } from "react";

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
      className={`mb-4 flex items-center justify-around gap-6 border border-neutral-300 p-1 text-sm text-neutral-800 italic ${className}`}
    >
      {post.date && (
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-neutral-500" />
          <span>{formatCompactDate(post.date)}</span>
        </div>
      )}

      {post.author && (
        <div className="flex items-center gap-2">
          <UserIcon className="h-5 w-5 text-neutral-500" />
          <span>{post.author}</span>
        </div>
      )}

      {post.tags && post.tags.length > 0 && (
        <div className="flex items-center gap-2">
          <TagIcon className="h-5 w-5 text-neutral-500" />
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
