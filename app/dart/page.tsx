import { BookOpenIcon } from "@heroicons/react/24/solid";

import { getPublishedPosts } from "@/app/_lib_/services";
import { AnnounceCard } from "@/app/entities/announce_card";
import { PageHeader } from "@/app/entities/page_header";
import { PageSection } from "@/app/entities/page_section";

export default async function Page() {
  const posts = await getPublishedPosts();
  const basicPosts = posts.filter(
    (post) => post.category?.toLowerCase() === "dart" && post.level === "basic",
  );

  const intermediatePosts = posts.filter(
    (post) =>
      post.category?.toLowerCase() === "dart" && post.level === "intermediate",
  );
  const advancedPosts = posts.filter(
    (post) =>
      post.category?.toLowerCase() === "dart" && post.level === "advanced",
  );

  return (
    <PageSection>
      <PageHeader icon={BookOpenIcon} iconColor="text-emerald-400">
        Старт в Dart: online курс
      </PageHeader>

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold">
          Базовый курс - <span className="italic">basic</span>
        </h3>
        <p className="text-gray-600">
          Освой основы Dart! Этот курс — первый и самый важный шаг в мир
          разработки на Dart. Наглядные примеры и практические задания помогут
          набить базу.
        </p>
        {basicPosts.map((post, index) => (
          <AnnounceCard key={post.slug} post={post} index={index} />
        ))}
      </div>

      <div className="flex flex-col gap-3 p-6">
        <h2 className="text-lg font-semibold">
          Продвинутый курс - <span className="italic">intermediate</span>
        </h2>
        <p className="text-gray-600">
          Готов вывести свои навыки Dart на новый уровень? Продолжаем дальше
          разберём сложные структуры, научимся работать с объектами и писать
          тесты. Продолжай развитие и становись профи!
          <span className="italic">ℹ️ Статьи появляются по мере написания</span>
        </p>
        {intermediatePosts.map((post, index) => (
          <AnnounceCard key={post.slug} post={post} index={index} />
        ))}
      </div>

      <div className="flex flex-col gap-3 p-6">
        <h2 className="text-lg font-semibold">
          Продвинутый курс - <span className="italic">advancedPosts</span>
        </h2>
        <p className="text-gray-600">
          Скоро, очень скоро!{" "}
          <span className="italic">ℹ️ Статьи появляются по мере написания</span>
        </p>
        {advancedPosts.map((post, index) => (
          <AnnounceCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </PageSection>
  );
}
