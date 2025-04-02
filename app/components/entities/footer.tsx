import { EnvelopeIcon, RssIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="flex w-full justify-center gap-3 bg-gray-800 py-4 text-sm text-white md:gap-6 md:text-base">
      <Link
        href="/contact"
        aria-label="Contact us"
        title="Contact"
        className="flex items-center"
      >
        <EnvelopeIcon className="h-5 w-5 text-yellow-300" />{" "}
      </Link>
      <span className="flex items-center">
        &copy; {new Date().getFullYear()} Digital Smart Learning
      </span>
      {/* Contact Link (Email) */}

      <Link
        href="/rss.xml"
        className="flex items-center"
        aria-label="RSS Feed"
        title="RSS Feed"
      >
        <RssIcon className="h-5 w-5 text-yellow-300" />
      </Link>
    </footer>
  );
};
