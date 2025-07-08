import { EnvelopeIcon, CodeBracketIcon } from "@heroicons/react/24/solid";

import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default function ContactPage() {
  return (
    <PageSection>
      <PageHeader icon={CodeBracketIcon} iconColor="text-indigo-500">
        Технологии проекта
      </PageHeader>

      <div className="mx-auto max-w-4xl rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-white/40 dark:bg-neutral-900/30 px-6 py-6">
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          <strong>Digital Smart Learning (DSL)</strong> — это платформа для обучения,
          созданная с применением современных веб-технологий и удобных инструментов разработки.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-disc list-inside text-sm">
          <li>React 19 + Server Components</li>
          <li>Next.js 15 с App Router</li>
          <li>Tailwind CSS 4 + кастомные темы</li>
          <li>Shadcn/UI + Heroicons</li>
          <li>TypeScript + ESLint + Prettier</li>
          <li>MDX + Remark + Shiki</li>
          <li>CI-ready: линтинг, форматирование, проверка типов</li>
          <li>Dark/Light Theme Switcher</li>
        </ul>
      </div>

      <PageHeader icon={EnvelopeIcon} iconColor="text-emerald-400" className="mt-12">
        Контакты
      </PageHeader>

      <div className="mx-auto max-w-4xl rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-white/40 dark:bg-neutral-900/30 px-6 py-6 space-y-4">
        <p className="text-sm leading-relaxed">
          Если у вас есть предложения, замечания или идеи по развитию проекта —
          буду рад обсудить.
        </p>

        <div className="text-sm">
          <span className="font-medium">Телеграм:</span>{" "}
          <a
            href="https://t.me/ptchom"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 hover:underline"
          >
            @ptchom
          </a>
        </div>

        <div className="text-sm">
          <span className="font-medium">Сайт:</span>{" "}
          <a
            href="https://dsl.by"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 hover:underline"
          >
            dsl.by
          </a>
        </div>
        <div className="text-sm">
          <span className="font-medium">Песочница:</span>{" "}многоязычный{" "}
          <a
            href="https://alcotest.dsl.by/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 hover:underline"
          >
            alcotest.dsl.by — мини-калькулятор трезвости
          </a>
        </div>
        <p className="text-xs text-muted-foreground pt-2">
          Постараюсь ответить как можно скорее. Спасибо за интерес к проекту!
        </p>
      </div>
    </PageSection>
  );
}
