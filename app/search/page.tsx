import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { Suspense } from "react";

import { getPublishedPosts } from "@/app/_lib_/services";
import { PageHeader } from "@/app/components/entities/page_header";
import { SearchComponent } from "@/app/search/search-component";

export default async function SearchPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="mx-auto max-w-4xl">
      <div className="mx-1 overflow-hidden rounded-3xl bg-white text-gray-800 shadow-2xl ring-1 ring-gray-100 dark:bg-gray-900 dark:text-gray-200">
        <PageHeader icon={MagnifyingGlassIcon} iconColor="text-yellow-500">
          Поиск
        </PageHeader>
        <Suspense fallback={<div>Loading search...</div>}>
          <SearchComponent initialPosts={posts} />
        </Suspense>
      </div>
    </section>
  );
}
