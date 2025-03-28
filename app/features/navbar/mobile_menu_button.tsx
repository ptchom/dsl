import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { FC } from "react";

interface MobileMenuButtonProps {
  isMenuOpen: boolean;
  onClick: () => void;
}

export const MobileMenuButton: FC<MobileMenuButtonProps> = ({
  isMenuOpen,
  onClick,
}) => (
  <button
    onClick={onClick}
    className="text-white focus:outline-none lg:hidden"
    aria-label="Toggle menu"
  >
    {isMenuOpen ? (
      <XMarkIcon className="h-6 w-6" />
    ) : (
      <Bars3Icon className="h-6 w-6" />
    )}
  </button>
);
