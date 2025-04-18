"use client";

import { CodeBracketIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

import ThemeToggle from "@/app/_lib_/theme/theme-toggle";
import { MobileMenuButton } from "@/app/components/features/navbar/mobile-menu-button";
import { NavLinks } from "@/app/components/features/navbar/nav-links";

import { useMenuToggle, useNavScroll } from "./hooks";

export const Navbar = () => {
  const scrolled = useNavScroll();
  const { isMenuOpen, toggleMenu, closeMenu } = useMenuToggle();
  return (
    <header>
      <nav
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-gray-900 shadow-lg" : "bg-gray-800"
        }`}
      >
        <div className="container mx-auto max-w-4xl px-4 py-2">
          <div className="flex items-center justify-between gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <CodeBracketIcon className="h-6 w-6 text-yellow-400" />
              <span className="text-xl text-white">DSL.BY</span>
            </Link>
            {/* hidden lg:flex */}
            <div className={twMerge("hidden items-center md:flex")}>
              <NavLinks />
              <ThemeToggle />
            </div>
            {/*</button>*/}

            {/*Mobile Menu Button */}
            <div className="flex gap-10 md:hidden">
              <ThemeToggle />
              <MobileMenuButton isMenuOpen={isMenuOpen} onClick={toggleMenu} />
            </div>
          </div>
        </div>
        {/*Mobile Menu*/}
        <div
          className={`md-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "visible max-h-96 opacity-100"
              : "invisible max-h-0 opacity-0"
          } overflow-hidden`}
        >
          <div className="flex flex-col gap-3 bg-gray-800 px-4 py-3 shadow-lg">
            <NavLinks mobile onLinkClick={closeMenu} />
          </div>
        </div>
      </nav>
    </header>
  );
};
