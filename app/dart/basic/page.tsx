import { BookOpenIcon } from "@heroicons/react/24/solid";

import { Metadata } from "next";

import { getPublishedPosts } from "@/app/_lib_/services";
import { ContentType, Level } from "@/app/_lib_/types";
import { AnnounceCard } from "@/app/components/entities/announce/announce-card";
import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";
import { NavDart } from "@/app/dart/navigation/nav-dart";

export default async function Page() {
  const posts = await getPublishedPosts();
  const basicPosts = posts.filter(
    (post) => post.category?.toLowerCase() === "dart" && post.level === "basic",
  );

  // const intermediatePosts = posts.filter(
  //   (post) =>
  //     post.category?.toLowerCase() === "dart" &&
  //     post.contentType === ContentType.Lesson &&
  //     post.level === Level.Basic,
  // );
  // const advancedPosts = posts.filter(
  //   (post) =>
  //     post.category?.toLowerCase() === "dart" &&
  //     post.contentType === ContentType.Lesson &&
  //     post.level === Level.Intermediate,
  // );

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Старт в Dart: online курс
      </PageHeader>
      <NavDart />
      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold">
          Базовый курс - <span className="italic">введение в Dart</span>
        </h3>

        <p className="">
          Освой основы Dart! Этот курс — первый и самый важный шаг в мир
          разработки на Dart. Наглядные примеры и практические задания помогут
          набить базу.
        </p>
        {basicPosts.map((post, index) => (
          <AnnounceCard key={post.slug} post={post} index={index} />
        ))}
      </div>
      <div className="m-6 rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold">Почему стоит изучать Dart?</h2>

        <p className="mb-3">
          Dart — современный, многоцелевой язык программирования, разработанный
          Google. Он стал особенно популярным благодаря фреймворку Flutter для
          создания кроссплатформенных мобильных приложений.
        </p>

        <p className="mb-3">Преимущества изучения Dart:</p>

        <ul className="mb-4 list-disc pl-6">
          <li className="mb-2">
            Простой синтаксис, похожий на Java и JavaScript, делает его
            доступным для новичков
          </li>
          <li className="mb-2">
            Отличная производительность благодаря компиляции в нативный код
          </li>
          <li className="mb-2">
            Встроенная поддержка асинхронного программирования
          </li>
          <li className="mb-2">
            Надёжная система типов для раннего обнаружения ошибок
          </li>
          <li className="mb-2">
            Возможность создавать приложения для различных платформ
          </li>
        </ul>

        <p className="mb-3">
          Наш курс разработан таким образом, чтобы ты мог плавно погрузиться в
          изучение Dart и постепенно развивать свои навыки от базового до
          продвинутого уровня. Начни с основ — изучите синтаксис, переменные и
          управляющие конструкции, а затем переходи к более сложным темам, таким
          как объектно-ориентированное программирование, асинхронность и работа
          с API.
        </p>

        <p>
          Независимо от твоего опыта в программировании, наш курс даст тебе
          прочную основу для дальнейшего развития в сфере разработки на Dart и
          Flutter. Присоединяйся к нам и сделайте первый шаг к новым
          возможностям в мире IT!
        </p>
      </div>{" "}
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
