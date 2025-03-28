"use client";

import { CodeBracketIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

import { MobileMenuButton } from "@/app/features/navbar/mobile_menu_button";
import { NavLinks } from "@/app/features/navbar/nav_links";

import { useMenuToggle, useNavScroll, useTheme } from "./hooks";

export const Navbar = () => {
  const scrolled = useNavScroll();
  const { isMenuOpen, toggleMenu, closeMenu } = useMenuToggle();
  const { theme, toggleTheme } = useTheme(); // Используем хук для темы

  return (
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

          <div className="hidden items-center lg:flex">
            <NavLinks />
          </div>

          {/* Кнопка переключения темы */}
          {/*<button*/}
          {/*  onClick={toggleTheme}*/}
          {/*  className="text-white dark:text-gray-200"*/}
          {/*  aria-label="Switch Theme"*/}
          {/*>*/}
          {/*  {theme === "light" ? "🌙" : "☀️"}*/}
          {/*</button>*/}

          {/* Mobile Menu Button */}
          <MobileMenuButton isMenuOpen={isMenuOpen} onClick={toggleMenu} />
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`transition-all duration-300 ease-in-out lg:hidden ${
          isMenuOpen
            ? "visible max-h-96 opacity-100"
            : "invisible max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="space-y-3 bg-gray-800 px-4 py-3 shadow-lg">
          <NavLinks mobile onLinkClick={closeMenu} />
        </div>
      </div>
    </nav>
  );
};
