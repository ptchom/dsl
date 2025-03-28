import { ReactNode } from "react";

interface ProseContainerProps {
  children: ReactNode;
}

export const ProseContainer = ({ children }: ProseContainerProps) => {
  const baseClasses =
    "prose-sm sm:prose lg:prose dark:prose-invert prose-wide p-2 lg:px-6 lg:pb-6";
  const imageClasses =
    "prose-img:mx-auto prose-img:rounded-xl prose-img:shadow-md prose-img:border prose-img:border-gray-300";
  const blockquoteClasses =
    "prose-blockquote:border-l-4 prose-blockquote:border-gray-400 prose-blockquote:pl-4 prose-blockquote:italic";
  const tableClasses =
    "prose-table:border prose-table:border-gray-300 prose-table:shadow-sm prose-table:rounded-lg";
  const h3Classes = "prose-h3:mt-2";
  return (
    <div
      className={`${baseClasses} ${imageClasses} ${blockquoteClasses} ${tableClasses} ${h3Classes}`}
      // className="prose-sm sm:prose lg:prose dark:prose-invert prose-wide prose-img:mx-auto prose-img:rounded-xl prose-img:shadow-md prose-img:border prose-img:border-gray-300 p-2 lg:px-6 lg:pb-6"
    >
      {children}
    </div>
  );
};
