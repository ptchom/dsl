import {
  ArrowUturnLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FolderIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { FC } from "react";

import { Post } from "@/app/_lib_/types";

interface NextPrevPageSectionProps {
  prevPost?: Post | null;
  nextPost?: Post | null;
  backLink?: string;
}

export const NextPrevPageSection: FC<NextPrevPageSectionProps> = ({
  prevPost,
  nextPost,
  backLink = "dart",
}) => {
  return (
    <div className="flex flex-col items-center justify-between gap-2 bg-gray-50 p-6 sm:flex-row dark:bg-gray-800">
      {prevPost && (
        <Link
          href={prevPost.path}
          className="flex w-full items-center justify-center rounded-xl bg-purple-600/10 px-5 py-2.5 text-purple-800 shadow-md transition-all duration-300 hover:bg-purple-600/20 hover:shadow-lg sm:w-auto dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50"
        >
          <ChevronLeftIcon className="mr-2 h-5 w-5 opacity-70" />
          Предыдущая статья
        </Link>
      )}
      <Link
        href={`/${backLink}`}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600/90 px-5 py-2.5 text-white shadow-md transition-all duration-300 hover:bg-blue-600 hover:shadow-xl sm:w-auto dark:bg-blue-700 dark:hover:bg-blue-800"
      >
        <FolderIcon className="ml-2 h-5 w-5 opacity-70" />
        Вернуться к списку
        <ArrowUturnLeftIcon className="ml-2 h-5 w-5 opacity-70" />
      </Link>
      {nextPost && (
        <Link
          href={nextPost.path}
          className="flex w-full items-center justify-center rounded-xl bg-purple-600/10 px-5 py-2.5 text-purple-800 shadow-md transition-all duration-300 hover:bg-purple-600/20 hover:shadow-lg sm:w-auto dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50"
        >
          Следующая статья
          <ChevronRightIcon className="ml-2 h-5 w-5 opacity-70" />
        </Link>
      )}
    </div>
  );
};
