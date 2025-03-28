import { BookOpenIcon } from "@heroicons/react/24/solid";

import { getPublishedPosts } from "@/app/_lib_/services";

import { AnnounceCard } from "@/app/entities/announce_card";
import { PageHeader } from "@/app/entities/page_header";
import { PageSection } from "@/app/entities/page_section";

export default async function Page() {
  const posts = await getPublishedPosts();
  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Dart: введение в программирование
      </PageHeader>

      <div className="flex flex-col justify-between gap-3">
        {posts.map((post, index) => (
          <AnnounceCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </PageSection>
  );
}
