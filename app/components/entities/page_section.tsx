import { FC, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface PageSectionProps {
  children: ReactNode;
}

export const PageSection: FC<PageSectionProps> = ({ children }) => (
  <section className="mx-auto max-w-4xl">
    <div
      className={twMerge(
        "mx-1 overflow-hidden rounded-3xl shadow-2xl ring-1",
        "bg-white text-gray-800 ring-gray-100 dark:bg-gray-900 dark:text-gray-200",
      )}
    >
      {children}
    </div>
  </section>
);
