import { EnvelopeIcon } from "@heroicons/react/24/solid";

import { PageHeader } from "@/app/entities/page_header";
import { PageSection } from "@/app/entities/page_section";

export default function ContactPage() {
  return (
    <PageSection>
      <PageHeader icon={EnvelopeIcon} iconColor="text-emerald-400">
        Контакты
      </PageHeader>

      <div className="prose prose-wide flex flex-col justify-start p-6">
        <p>
          Это мой личный проект. Если есть время, то я буду рад помочь! Если у
          вас есть уже сформулированные вопросы или предложения, не стесняйтесь
          связаться со мной.
        </p>
        <span>
          Андрей Подлубный<strong>Телеграм: </strong>t.me/ptchom
        </span>
      </div>

      <div className="mb-2 text-center">
        <p className="text-sm md:text-base">
          Я постараюсь ответить как можно скорее. Благодарю за интерес!
        </p>
      </div>
    </PageSection>
  );
}
