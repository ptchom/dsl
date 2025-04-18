import {
  BeakerIcon,
  CogIcon,
  ArrowRightIcon,
  BookOpenIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/solid";
import { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default function Home() {
  const TAGS = ["open source", "бесплатно", "онлайн обучение", "войти в IT"];
  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Уроки программирования онлайн: от новичка до профи
      </PageHeader>
      <article className="my-1 block bg-white p-6 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
        <div>
          <h3 className="mb-3 flex items-center gap-3 text-xl font-semibold">
            <BeakerIcon className="h-6 w-6 text-indigo-600" />
            Текущие курсы
          </h3>
          <ul className="gap2 flex list-disc flex-col pl-6">
            <li className="group transition-colors">
              <Link
                href="/dart"
                className="flex items-center transition-all duration-300 ease-in-out hover:text-indigo-600"
              >
                <span className="border-b border-gray-300 transition-all group-hover:border-indigo-600">
                  Введение в Dart
                </span>
                <ArrowRightIcon className="ml-2 h-4 w-4 text-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </li>
            <li className="group transition-colors">
              <Link
                href="/next-js/jamstack"
                className="flex items-center transition-all duration-300 ease-in-out hover:text-indigo-600"
              >
                <span className="border-b border-gray-300 transition-all group-hover:border-indigo-600">
                  Туториал по созданию SSG веб страницы на - Next.js
                </span>
                <ArrowRightIcon className="ml-2 h-4 w-4 text-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="my-3 flex items-center gap-3 text-xl font-semibold">
            <CogIcon className="h-6 w-6 text-indigo-600" />
            Курсы в разработке
          </h3>
          <ul className="gap2 flex list-disc flex-col pl-6">
            {[
              "Основы Git",
              "Введение в Linux",
              "Flutter для начинающих",
              "Java: базовый уровень",
              "JavaScript для начинающих",
              "Основы веб-верстки",
            ].map((course, index) => (
              <li key={index} className="group transition-colors">
                {course}
              </li>
            ))}
          </ul>
        </div>

        <p className="p-4">
          Полезные материалы, практические задачи и разбор сложных тем для
          начинающих разработчиков, студентов и всех, кто изучает
          программирование. Доступные объяснения, примеры кода и советы для
          успешного освоения IT-навыков. Наши курсы рассчитаны на абсолютных
          новичков — пошаговые инструкции, понятные объяснения и готовые примеры
          помогут вам уверенно сделать первые шаги в программировании.
          Развивайтесь в своем темпе, изучая языки программирования, алгоритмы и
          лучшие практики от опытных разработчиков.
        </p>
        <p className="mb-2 flex flex-row px-2">
          <ExclamationTriangleIcon className="mx-2 h-6 w-6 text-orange-400" />
          Сайт находится в стадии разработки и некоторые вещи пока не работают
          или работают не так, как надо. Один из примеров — возможные недостатки
          с тёмно-светло-системной темой.
        </p>
        <p className="my-2 flex max-w-fit flex-row rounded-xl border border-gray-200 p-2 text-sm">
          <InformationCircleIcon className="mx-2 h-6 w-6 text-blue-500" />
          Видео-уроки со временем будут доступны на YouTube и Udemy
        </p>

        <div className="flex flex-wrap gap-2">
          {TAGS.map((tag, index) => (
            <span
              key={index}
              // bg-white p-6 text-[#37352f] dark:bg-[#191919] dark:text-[#ffffffcf]
              className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-800 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </PageSection>
  );
}

export const metadata: Metadata = {
  title: "Бесплатные компьютерные курсы на DSL.BY",
  description:
    "Онлайн-курсы по программированию, веб-разработке, дизайну и IT. Обучение для всех! - DSL.BY",
  openGraph: {
    images: ["/images/front-default.png"],
  },
  keywords: [
    "бесплатные курсы",
    "онлайн-обучение",
    "программирование",
    "веб-разработка",
    "дизайн",
    "IT-образование",
  ],
  authors: [{ name: "DSL.BY - Команда Digital Smart Learning" }],
  creator: "Andrej Podlubnyj",
  publisher: "DSL.BY",
};
