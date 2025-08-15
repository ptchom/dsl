import { BookOpenIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

import { twMerge } from "tailwind-merge";

import { getPublishedPosts } from "@/app/_lib_/services";
import { ContentType, Level } from "@/app/_lib_/types";
import { Teaser } from "@/app/components/entities/announce/teaser-card";
import { PageHeader } from "@/app/components/entities/page-header";
import { PageSection } from "@/app/components/entities/page-section";

export default async function TipsAndTricks() {
  const posts = await getPublishedPosts();
  const basicPosts = posts.filter(
    (post) =>
      post.category?.toLowerCase() === "tips-and-tricks" &&
      post.contentType === ContentType.Article,
  );

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Старт в Dart: online курс
      </PageHeader>

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold">
          Полезные советы - <span className="italic">фронтендерам</span>
        </h3>
        <p className="">Идеи, которые касаются всех</p>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-4 md:flex-row">
            {basicPosts.slice(0, 3).map((post, index) => (
              <Teaser key={post.slug} {...post} />
            ))}
          </div>

          <div className="flex flex-col items-end justify-center">
            {basicPosts.length > 3 && (
              <Link
                href="/dart/basic"
                className={twMerge(
                  "inline-block rounded-2xl px-4 py-2 font-semibold shadow-md transition",
                  "bg-emerald-500 text-white hover:bg-emerald-600",
                )}
              >
                Больше базовых статей тут...
              </Link>
            )}
          </div>
        </div>
      </div>
    </PageSection>
  );
}
