import { BookOpenIcon } from "@heroicons/react/24/solid";
import { FC, ReactNode } from "react";

type HeroIcon = typeof BookOpenIcon;

interface PageHeaderProps {
  icon: HeroIcon;
  children: ReactNode;
  background?: string;
  backgroundFrom?: string;
  backgroundTo?: string;
  iconColor?: string;
  titleColor?: string;
  className?: string; // Добавлен необязательный класс
}

export const PageHeader: FC<PageHeaderProps> = ({
  icon: Icon,
  children,
  background,
  backgroundFrom = "from-purple-600",
  backgroundTo = "to-blue-600",
  iconColor = "text-yellow-300",
  titleColor = "text-white",
  className = "",
}) => {
  const backgroundClass = background
    ? `bg-${background}`
    : `bg-gradient-to-r ${backgroundFrom} ${backgroundTo}`;

  return (
    <header
      className={`${backgroundClass} flex items-center space-x-3 px-2 py-8 sm:space-x-4 sm:p-8 ${className}`}
    >
      <Icon className={`h-8 w-8 ${iconColor}`} />
      <h1 className={`text-2xl font-extrabold ${titleColor}`}>{children}</h1>
    </header>
  );
};
