import Link from "next/link";
import { FC, ReactNode } from "react";

interface NavItem {
  name: string;
  href: string;
  title: string;
}

export const NavDart: FC = () => {
  const navItems: NavItem[] = [
    { name: "Dart", href: "/dart", title: "Dart главная" },
    { name: "Введение в Dart", href: "/dart/basic", title: "Введение" },
    {
      name: "Продвинутый уровень",
      href: "/dart/intermediate",
      title: "Intermediate",
    },
    // { name: "Углубленние в Dart", href: "/dart/advanced", title: "Advanced" },
    // { name: "Экспертный", href: "/dart/expert", title: "Expert" },
  ];

  const linksMapped: ReactNode[] = navItems.map((item) => (
    <li key={item.name}>
      <Link
        href={item.href}
        title={item.title}
        className="block px-4 py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:text-neutral-300 dark:hover:bg-neutral-800"
      >
        {item.name}
      </Link>
    </li>
  ));

  return (
    <nav className="mt-2 ml-2 rounded-md bg-white shadow-sm dark:bg-neutral-900">
      <ul className="flex flex-row space-x-4 p-2">{linksMapped}</ul>
    </nav>
  );
};
