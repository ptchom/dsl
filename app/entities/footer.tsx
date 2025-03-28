import { EnvelopeIcon, RssIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="flex w-full flex-col items-center gap-2 bg-gray-800 py-4 text-sm text-white md:flex-row md:justify-center md:gap-4 md:text-base">
      <Link
        href="/contact"
        className="flex items-center space-x-1 text-blue-400 hover:text-blue-300"
        aria-label="Contact us"
        title="Contact"
      >
        <EnvelopeIcon className="h-5 w-5 text-yellow-300" />{" "}
      </Link>
      <span>&copy; {new Date().getFullYear()} Digital Smart Learning</span>
      {/* Contact Link (Email) */}

      <Link
        href="/rss.xml"
        className="flex items-center space-x-1 text-blue-400 hover:text-blue-300"
        aria-label="RSS Feed"
        title="RSS Feed"
      >
        <RssIcon className="h-5 w-5 text-yellow-300" />
      </Link>
    </footer>
  );
};
