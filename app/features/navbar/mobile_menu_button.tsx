import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { FC } from "react";

interface MobileMenuButtonProps {
  isMenuOpen: boolean;
  onClick: () => void;
  breakpoint?: string;
}

export const MobileMenuButton: FC<MobileMenuButtonProps> = ({
  isMenuOpen,
  onClick,
  breakpoint = "md",
}) => (
  <button
    onClick={onClick}
    className={clsx("text-white focus:outline-none md:hidden")}
    aria-label="Toggle menu"
  >
    {isMenuOpen ? (
      <XMarkIcon className="h-6 w-6" />
    ) : (
      <Bars3Icon className="h-6 w-6" />
    )}
  </button>
);
