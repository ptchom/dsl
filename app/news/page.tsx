import { BookOpenIcon } from "@heroicons/react/24/solid";
import { Metadata } from "next";

import { getPublishedPosts } from "@/app/_lib_/services";
import { ContentType } from "@/app/_lib_/types";
import { Teaser } from "@/app/components/entities/announce/teaser-card";
import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default async function NewsPage() {
  const posts = await getPublishedPosts();
  const news = posts
    .filter(
      (post) =>
        post.category?.toLowerCase() === "news" &&
        post.contentType === ContentType.News,
    )
    .sort((a, b) => {
      const dateA = new Date(a.date!);
      const dateB = new Date(b.date!);
      return dateB.getTime() - dateA.getTime();
    });

  // Group news into chunks of 3
  const newsGroups = [];
  for (let i = 0; i < news.length; i += 3) {
    newsGroups.push(news.slice(i, i + 3));
  }

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Новости
      </PageHeader>

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold">Новости мира IT и технологий</h3>
        <p className="">
          Актуальные новости, обновления и события из мира IT. Будьте в курсе
          последних трендов развития технологий и образования - DSL.BY
        </p>
        <div className="flex flex-col gap-6">
          {newsGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="flex flex-col gap-4 md:flex-row">
              {group.map((post) => (
                <Teaser key={post.slug} {...post} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
export const metadata: Metadata = {
  title: "Новости и обновления DSL.BY",
  description:
    "Актуальные новости, обновления и события из мира IT. Будьте в курсе последних трендов развития технологий и образования - DSL.BY",
  keywords: [
    "IT новости",
    "технологические новости",
    "обновления курсов",
    "новости программирования",
    "события IT",
    "цифровые технологии",
    "образовательные новости",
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
    title: "Новости и события на DSL.BY",
    description:
      "Актуальные новости и события из мира IT. Следите за обновлениями и будьте в курсе последних тенденций.",
    siteName: "Компьютерные курсы",
    images: ["/images/news-default.png"],
  },
};
