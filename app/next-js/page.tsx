import { BookOpenIcon } from "@heroicons/react/24/solid";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { twMerge } from "tailwind-merge";

import { getPublishedPosts } from "@/app/_lib_/services";
import { ContentType, Level } from "@/app/_lib_/types";
import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default async function NextJsPage() {
  const posts = await getPublishedPosts();
  const nextJSPosts = posts.filter(
    (post) =>
      post.category?.toLowerCase() === "next" &&
      post.contentType === ContentType.Tutorial &&
      post.level === Level.Advanced &&
      post.tags?.includes("Jamstack"),
  );

  const image =
    nextJSPosts?.[0]?.images?.[0] ||
    "/images/jamstack-guide/jamstack-guide.webp";

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Next.js
      </PageHeader>

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold">
          Что такое Next.js и зачем его изучать?
        </h3>
        <p className="">
          Next.js — это современный фреймворк на базе React, который упрощает
          создание быстрых, SEO-дружелюбных и масштабируемых веб-приложений. Он
          поддерживает серверный рендеринг (SSR), статическую генерацию (SSG),
          маршрутизацию из коробки и идеально подходит для разработки сайтов в
          стиле Jamstack. Если ты хочешь создавать профессиональные сайты и
          приложения с чистой архитектурой, высокой скоростью загрузки и удобным
          пользовательским опытом — Next.js станет отличным выбором.
        </p>

        <Link
          href="/next-js/jamstack"
          className={twMerge(
            "block rounded-2xl bg-blue-400/50 px-4 py-3 shadow-md transition hover:bg-blue-400",
          )}
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Image
              src={image}
              alt="jamstack"
              width={120}
              height={120}
              className="rounded-xl border border-blue-300 p-1"
            />
            <div className="text-left sm:text-start">
              <strong className="block">Курс по созданию Jamstack:</strong>
              Пошаговое руководство по созданию сайта на Next.js с
              использованием Markdown-файлов.
            </div>
          </div>
        </Link>
        <p className="text-sm text-gray-700">
          Это не замена документации, а твой компас: он покажет направление,
          упростит первые шаги и поможет быстрее перейти от теории к работающему
          проекту.
        </p>
      </div>
    </PageSection>
  );
}

export const metadata: Metadata = {
  title: "Next.js — гайды и инструкции по современному фреймворку на DSL.BY",
  description:
    "Изучи Next.js с нуля! Подробные гайды, установка, настройка и практические примеры для начинающих и продвинутых разработчиков. – DSL.BY",
  keywords: [
    "Next.js",
    "курс по Next.js",
    "фреймворк React",
    "SSR и SSG",
    "гайд Next.js",
    "установка Next.js",
    "фронтенд-разработка",
    "программирование",
    "DSL.BY",
  ],
  authors: [{ name: "DSL.BY" }],
  creator: "Andrej Podlubnyj",
  publisher: "DSL.BY",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    title: "Next.js — гайды и инструкции по современному фреймворку на DSL.BY",
    description:
      "Подробный курс и гайды по Next.js: установка, настройка, маршрутизация, API-роуты и многое другое.",
    siteName: "Компьютерные курсы",
    images: ["/images/nextjs-course-default.png"],
  },
};
