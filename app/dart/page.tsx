import { BookOpenIcon } from "@heroicons/react/24/solid";
import { Metadata } from "next";
import Link from "next/link";

import { twMerge } from "tailwind-merge";

import { getPublishedPosts } from "@/app/_lib_/services";
import { ContentType, Level } from "@/app/_lib_/types";
import { Teaser } from "@/app/components/entities/announce/teaser-card";
import { PageHeader } from "@/app/components/entities/page_header";
import { PageSection } from "@/app/components/entities/page_section";

export default async function Page() {
  const posts = await getPublishedPosts();
  const basicPosts = posts.filter(
    (post) =>
      post.category?.toLowerCase() === "dart" &&
      post.contentType === ContentType.Lesson &&
      post.level === Level.Basic,
  );

  const intermediatePosts = posts
    .filter(
      (post) =>
        post.category?.toLowerCase() === "dart" &&
        post.contentType === ContentType.Lesson &&
        post.level === Level.Intermediate,
    )
    .slice(0, 3); // Берем только первые 3

  const advancedPosts = posts
    .filter(
      (post) =>
        post.category?.toLowerCase() === "dart" &&
        post.contentType === ContentType.Lesson &&
        post.level === Level.Advanced,
    )
    .slice(0, 3); // Берем только первые 3

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Старт в Dart: online курс
      </PageHeader>

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold">
          Базовый курс - <span className="italic">basic</span>
        </h3>
        <p className="">
          Освой основы Dart! Этот курс — первый и самый важный шаг в мир
          разработки на Dart. Наглядные примеры и практические задания помогут
          набить базу.
        </p>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-4 md:flex-row">
            {basicPosts.slice(0, 3).map((post, index) => (
              <Teaser key={post.slug} {...post} />
            ))}
          </div>

          <div className="flex flex-col items-end justify-center">
            {basicPosts.length > 3 && (
              <Link
                href="/dart/basic"
                className={twMerge(
                  "inline-block rounded-2xl px-4 py-2 font-semibold shadow-md transition",
                  "bg-emerald-500 text-white hover:bg-emerald-600",
                )}
              >
                Больше базовых статей тут...
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-6">
        <h2 className="text-lg font-semibold">
          Продвинутый курс - <span className="italic">intermediate</span>
        </h2>
        <p className="">
          Готов вывести свои навыки Dart на новый уровень? Продолжаем дальше
          разберём сложные структуры, научимся работать с объектами и писать
          тесты. Продолжай развитие и становись профи!
          <span className="italic">ℹ️ Статьи появляются по мере написания</span>
        </p>
        {intermediatePosts.slice(0, 3).map((post, index) => (
          <Teaser key={post.slug} {...post} colorScheme="green" />
        ))}
        {posts.filter(
          (post) =>
            post.category?.toLowerCase() === "dart" &&
            post.contentType === ContentType.Lesson &&
            post.level === Level.Intermediate,
        ).length > 3 && (
          <Link
            href="/dart/basic"
            className={twMerge(
              "inline-block rounded-2xl px-4 py-2 font-semibold shadow-md transition",
              "bg-emerald-500 text-white hover:bg-emerald-600",
            )}
          >
            Больше продвинутых статей тут...
          </Link>
        )}
      </div>

      <div className="flex flex-col gap-3 p-6">
        <h2 className="text-lg font-semibold">
          Продвинутый курс - <span className="italic">advanced</span>
        </h2>
        <p className="">
          Скоро, очень скоро!{" "}
          <span className="italic">ℹ️ Статьи появляются по мере написания</span>
        </p>
        {advancedPosts.slice(0, 3).map((post, index) => (
          <Teaser key={post.slug} {...post} />
        ))}
        {posts.filter(
          (post) =>
            post.category?.toLowerCase() === "dart" &&
            post.contentType === ContentType.Lesson &&
            post.level === Level.Advanced,
        ).length > 3 && (
          <Link
            href="/dart/basic"
            className={twMerge(
              "inline-block rounded-2xl px-4 py-2 font-semibold shadow-md transition",
              "bg-emerald-500 text-white hover:bg-emerald-600",
            )}
          >
            Больше продвинутых статей тут...
          </Link>
        )}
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
    images: ["/images/front-default.png"],
  },
};
