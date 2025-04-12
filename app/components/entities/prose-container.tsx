import clsx from "clsx";
import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface ProseContainerProps {
  children: ReactNode;
}
export const ProseContainer = ({ children }: ProseContainerProps) => {
  const baseClasses = "prose prose-wide p-2 lg:px-6 lg:pb-6";
  const imageClasses =
    "prose-img:mx-auto prose-img:rounded-xl prose-img:shadow-md prose-img:border prose-img:border-gray-300";
  const blockquoteClasses =
    "prose-blockquote:border-l-4 prose-blockquote:border-gray-400 prose-blockquote:pl-4 prose-blockquote:italic";
  const tableClasses =
    "prose-table:border prose-table:border-gray-400 prose-table:shadow-md prose-table:rounded-lg prose-td:px-2";
  const h3Classes = "prose-h3:mt-3 prose-h3:text-xl prose-h3:font-semibold";
  const preClasses =
    "prose-pre:font-mono prose-pre:bg-gray-50 prose-pre:p-2 prose-pre:rounded-md prose-pre:shadow-md prose-pre:text-indigo-800 prose-pre:font-semibold  prose-pre:border prose-pre:border-gray-600 prose-pre:max-w-fit";

  // const darkModeClasses =
  //   "text-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:text-gray-50 dark:prose-h3:text-gray-100";
  const newStyles = "article";
  return (
    <div
      className={twMerge(
        baseClasses,
        imageClasses,
        blockquoteClasses,
        tableClasses,
        h3Classes,
        "prose-table",
        preClasses,
        // darkModeClasses,
        newStyles,
      )}
    >
      {children}
    </div>
  );
};
