import { BookOpenIcon } from "@heroicons/react/24/solid";

import { Metadata } from "next";

import { getPublishedPosts } from "@/app/_lib_/services";
import { ContentType, Level } from "@/app/_lib_/types";
import { AnnounceCard } from "@/app/components/entities/announce/announce-card";
import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default async function Page() {
  const posts = await getPublishedPosts();
  const advancedPosts = posts.filter(
    (post) =>
      post.category?.toLowerCase() === "dart" &&
      post.contentType === ContentType.Lesson &&
      post.level === Level.Intermediate,
  );

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Старт в Dart: online курс
      </PageHeader>

      <div className="flex flex-col gap-3 p-6">
        <h2 className="text-lg font-semibold">
          Продвинутый курс - <span className="italic">advancedPosts</span>
        </h2>
        <p className="">
          Скоро, очень скоро!{" "}
          <span className="italic">ℹ️ Статьи появляются по мере написания</span>
        </p>
        {advancedPosts.map((post, index) => (
          <AnnounceCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </PageSection>
  );
}

export const metadata: Metadata = {
  title: "Dart - курс по языку программирования на DSL.BY",
  description:
    "Изучи язык программирования Dart с нуля! Подробный курс с практическими примерами. - DSL.BY - Digital Smart Learning",
  keywords: [
    "бесплатные курсы",
    "онлайн-обучение",
    "Dart",
    "язык программирования Dart",
    "фронтенд-разработка",
    "мобильная разработка",
    "IT-образование",
  ],
  authors: [{ name: "DSL.BY - Команда Digital Smart Learning" }],
  creator: "Andrej Podlubnyj",
  publisher: "DSL.BY - Digital Smart Learning",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    title: "Dart - курс по языку программирования на DSL.BY",
    description:
      "Изучи язык программирования Dart с нуля! Подробный курс с практическими примерами.",
    siteName: "DSL.BY - Digital Smart Learning",
    images: ["/dart-course-image.jpg"],
  },
};
