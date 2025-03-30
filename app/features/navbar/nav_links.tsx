import Link from "next/link";
import { FC } from "react";

import { NAV_LINKS } from "@/app/_config_/constants/nav_links";
import ThemeToggle from "@/app/_lib_/theme/theme-toggle";

interface NavLinksProps {
  mobile?: boolean;
  onLinkClick?: () => void;
}

export const NavLinks: FC<NavLinksProps> = ({
  mobile = false,
  onLinkClick,
}) => {
  const linkClasses = mobile
    ? "block rounded-md px-3 py-2 text-white hover:bg-white/10 active:scale-[0.98] transition-all duration-200 ease-in-out hover:text-gray-200"
    : "font-medium text-white hover:bg-white/10 active:scale-[0.98] px-4 py-1 rounded-md transition-all duration-200 ease-in-out hover:text-gray-200";

  return (
    <>
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={linkClasses}
          onClick={onLinkClick}
        >
          <span className="relative inline-block">
            {link.label}
            <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transform bg-white transition-transform duration-300 group-hover:scale-x-100"></span>
          </span>
        </Link>
      ))}
      <ThemeToggle />
    </>
  );
};
