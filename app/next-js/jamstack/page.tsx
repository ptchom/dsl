import { BookOpenIcon } from "@heroicons/react/24/solid";
import { Metadata } from "next";

import { getPublishedPosts } from "@/app/_lib_/services";
import { AnnounceCard } from "@/app/components/entities/announce/announce-card";
import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default async function NextJsPage() {
  const posts = await getPublishedPosts();
  const nextJSPosts = posts.filter(
    (post) =>
      post.category?.toLowerCase() === "next" &&
      post.specialName === "next-jamstack",
  );

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Что такое Next.js и зачем его изучать?{" "}
      </PageHeader>

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold">
          Пример создания SSG веб страницы или Jamstack сайта на - Next.js
          <span className="italic"> Next.js</span>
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
        <div className="flex flex-col gap-3 p-6">
          {nextJSPosts.map((post, index) => (
            <AnnounceCard key={post.slug} post={post} index={index} />
          ))}
        </div>
        <p className="">
          Полный гайд с исходным кодом проекта доступен на нашем
          GitHub-репозитории — ты сможешь клонировать его, запустить локально и
          разобраться в каждом шаге. А если ты предпочитаешь учиться по видео,
          то на YouTube тебя ждут подробные видеоуроки с объяснением каждой
          строки кода, best practices и советами по созданию настоящего
          Jamstack-сайта на базе Next.js. Это отличная возможность быстро
          погрузиться в современную фронтенд-разработку, разобраться в нюансах
          статической генерации и начать применять полученные знания на
          практике.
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
