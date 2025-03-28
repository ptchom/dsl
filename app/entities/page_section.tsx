import { FC, ReactNode } from "react";

interface PageSectionProps {
  children: ReactNode;
}

export const PageSection: FC<PageSectionProps> = ({ children }) => (
  <section className="mx-auto max-w-4xl px-2 py-1 sm:px-8">
    <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-gray-100">
      {children}
    </div>
  </section>
);
