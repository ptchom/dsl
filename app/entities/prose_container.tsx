import clsx from "clsx";
import { ReactNode } from "react";

interface ProseContainerProps {
  children: ReactNode;
}

export const ProseContainer = ({ children }: ProseContainerProps) => {
  // const { theme } = useTheme(); // Получаем текущую тему из хука

  const baseClasses =
    "prose-sm sm:prose lg:prose dark:prose-invert prose-wide p-2 lg:px-6 lg:pb-6 dark:bg-gray-900 dark:text-gray-200";
  const imageClasses =
    "prose-img:mx-auto prose-img:rounded-xl prose-img:shadow-md prose-img:border prose-img:border-gray-300";
  const blockquoteClasses =
    "prose-blockquote:border-l-4 prose-blockquote:border-gray-400 prose-blockquote:pl-4 prose-blockquote:italic";
  const tableClasses =
    "prose-table:border prose-table:border-gray-300 prose-table:shadow-sm prose-table:rounded-lg";
  const h3Classes = "prose-h3:mt-2";

  // Добавление фонового цвета в зависимости от текущей темы
  // const backgroundClass = theme === "dark" ? "bg-gray-900" : "bg-white";

  return (
    <div
      className={clsx(
        baseClasses,
        imageClasses,
        blockquoteClasses,
        tableClasses,
        h3Classes,
      )}
    >
      {children}
    </div>
  );
};
