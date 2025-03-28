import {
  BeakerIcon,
  CogIcon,
  ArrowRightIcon,
  BookOpenIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";

import { PageHeader } from "@/app/entities/page_header";
import { PageSection } from "@/app/entities/page_section";

export default function Home() {
  const TAGS = ["open source", "бесплатно", "онлайн обучение", "войти в IT"];
  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Уроки программирования онлайн: от новичка до профи
      </PageHeader>
      <article className="my-1 block p-6">
        <div>
          <h3 className="mb-3 flex items-center text-xl font-semibold text-gray-800">
            <BeakerIcon className="h-6 w-6 text-indigo-600" />
            Текущие курсы
          </h3>
          <ul className="space-y-2">
            <li className="group">
              <Link
                href="/dart"
                className="flex items-center text-gray-700 transition-all duration-300 ease-in-out hover:text-indigo-600"
              >
                <span className="border-b border-gray-300 transition-all group-hover:border-indigo-600">
                  Введение в Dart
                </span>
                <ArrowRightIcon className="ml-2 h-4 w-4 text-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="my-3 flex items-center text-xl font-semibold text-gray-800">
            <CogIcon className="mr-2 h-6 w-6 text-indigo-600" />
            Курсы в разработке
          </h3>
          <ul className="list-disc space-y-1 pl-6 text-gray-600">
            {[
              "Основы Git",
              "Введение в Linux",
              "Flutter для начинающих",
              "Java: базовый уровень",
              "JavaScript для начинающих",
              "Основы веб-верстки",
            ].map((course, index) => (
              <li key={index} className="transition-colors hover:text-gray-800">
                {course}
              </li>
            ))}
          </ul>
        </div>

        <p className="p-4 text-sm text-gray-600">
          Полезные материалы, практические задачи и разбор сложных тем для
          начинающих разработчиков, студентов и всех, кто изучает
          программирование. Доступные объяснения, примеры кода и советы для
          успешного освоения IT-навыков. Наши курсы рассчитаны на абсолютных
          новичков — пошаговые инструкции, понятные объяснения и готовые примеры
          помогут вам уверенно сделать первые шаги в программировании.
          Развивайтесь в своем темпе, изучая языки программирования, алгоритмы и
          лучшие практики от опытных разработчиков.
        </p>

        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
          <p className="mb-2 text-sm text-gray-600">
            <span className="font-medium">💡 Информация:</span> Видео-уроки
            будут доступны на YouTube и Udemy
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((tag, index) => (
            <span
              key={index}
              className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-700 transition-colors hover:bg-indigo-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </PageSection>
  );
}
