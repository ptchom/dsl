import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

import { Post } from "@/app/_lib_/types";

type ColorScheme =
  | "default"
  | "dark"
  | "accent"
  | "bright"
  | "green"
  | "rosa"
  | "techno"
  | "steam-punk";

interface TeaserProps extends Post {
  colorScheme?: ColorScheme;
}

const colorSchemes = {
  default: {
    borderColor: "border-gray-300",
    hoverBorderColor: "hover:border-blue-500",
    hoverBgColor: "hover:bg-blue-50 dark:hover:bg-blue-900/30",
    textColor: "text-gray-800 dark:text-gray-200",
  },
  dark: {
    borderColor: "border-gray-700",
    hoverBorderColor: "hover:border-gray-500",
    hoverBgColor: "hover:bg-gray-800 dark:hover:bg-gray-900/80",
    textColor: "text-gray-200 dark:text-white",
  },
  accent: {
    borderColor: "border-purple-400",
    hoverBorderColor: "hover:border-purple-600",
    hoverBgColor: "hover:bg-purple-100/50 dark:hover:bg-purple-900/40",
    textColor: "text-purple-700 dark:text-purple-300",
  },
  bright: {
    borderColor: "border-yellow-400",
    hoverBorderColor: "hover:border-yellow-600",
    hoverBgColor: "hover:bg-yellow-100/60 dark:hover:bg-yellow-800/30",
    textColor: "text-yellow-800 dark:text-yellow-200",
  },
  green: {
    borderColor: "border-green-500",
    hoverBorderColor: "hover:border-green-700",
    hoverBgColor: "hover:bg-green-100/50 dark:hover:bg-green-900/40",
    textColor: "text-green-800 dark:text-green-200",
  },
  rosa: {
    borderColor: "border-pink-400",
    hoverBorderColor: "hover:border-pink-600",
    hoverBgColor: "hover:bg-pink-100/50 dark:hover:bg-pink-900/30",
    textColor: "text-pink-700 dark:text-pink-200",
  },
  techno: {
    borderColor: "border-cyan-500",
    hoverBorderColor: "hover:border-cyan-700",
    hoverBgColor: "hover:bg-cyan-100/40 dark:hover:bg-cyan-900/50",
    textColor: "text-cyan-800 dark:text-cyan-200",
  },
  "steam-punk": {
    borderColor: "border-amber-600",
    hoverBorderColor: "hover:border-amber-800",
    hoverBgColor: "hover:bg-amber-200/50 dark:hover:bg-amber-900/40",
    textColor: "text-amber-900 dark:text-amber-300",
  },
};

export const Teaser: FC<TeaserProps> = ({
  slug,
  title,
  description,
  date,
  tags,
  category,
  path,
  colorScheme = "default",
  images,
}) => {
  const { borderColor, hoverBorderColor, hoverBgColor, textColor } =
    colorSchemes[colorScheme];

  return (
    <Link
      href={path}
      className={`flex flex-1 flex-col justify-between gap-0.5 rounded-md border p-1 transition-all ${borderColor} ${hoverBorderColor} ${hoverBgColor}`}
    >
      <h2 className={`m-0 p-0 text-xl font-semibold ${textColor}`}>{title}</h2>
      {images && images[0] && (
        <Image
          src={images[0]}
          alt={title}
          width="250"
          height="100"
          className="mx-auto max-w-fit rounded-2xl border border-amber-300 p-1"
        />
      )}
      <div className={`${textColor}`}>
        {description || "Learn something new today!"}
      </div>
    </Link>
  );
};
