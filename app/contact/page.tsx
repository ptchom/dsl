import { EnvelopeIcon } from "@heroicons/react/24/solid";

import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default function ContactPage() {
  return (
    <PageSection>
      <PageHeader icon={EnvelopeIcon} iconColor="text-emerald-400">
        Контакты
      </PageHeader>

      <div className="m-2 flex flex-col justify-start gap-2 px-6">
        <blockquote className="m-0 border-l-4 border-emerald-400 p-0 pl-4 text-lg">
          <p className="m-0 p-0">
            Это мой личный проект.{" "}
            <span className="font-medium underline">Если</span> есть время, то я
            буду рад помочь! <span className="font-medium underline">Если</span>{" "}
            у вас есть уже сформулированные вопросы или предложения, не
            стесняйтесь связаться со мной.
          </p>
        </blockquote>
        <p className="m-0 text-right">
          — <cite className="m-0 p-0">Андрей Подлубный</cite>
        </p>
        <p className="mt-4">
          <strong>Телеграм:</strong> t.me/ptchom
        </p>
        <p className="text-sm italic md:text-base">
          Я постараюсь ответить как можно скорее. Благодарю за интерес!
        </p>
      </div>
    </PageSection>
  );
}
