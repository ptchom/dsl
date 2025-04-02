import { NewspaperIcon } from "@heroicons/react/24/solid";

import { PageHeader } from "@/app/components/entities/page_header";
import { PageSection } from "@/app/components/entities/page_section";

export default function NewsPage() {
  return (
    <PageSection>
      <PageHeader icon={NewspaperIcon} iconColor="text-emerald-400">
        Новости
      </PageHeader>

      <div className="flex flex-col justify-start gap-2 p-6">
        <p>
          В этом разделе будут размещены все важные новости и обновления. На
          данный момент новостей нет, но они появятся скоро!
        </p>
        <p className="mt-4 text-lg font-semibold">
          Следите за обновлениями, чтобы не пропустить самые интересные события.
        </p>
        <p className="text-sm md:text-base">
          Новости будут обновляться, как только появятся важные события и
          события, которые стоят внимания.
        </p>
      </div>
    </PageSection>
  );
}
