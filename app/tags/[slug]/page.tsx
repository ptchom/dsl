import { Metadata } from "next";
import Link from "next/link"; // Импортируем Link из next.js
import { notFound } from "next/navigation";

import { getTagByName, getTags, getPostBySlug } from "@/app/_lib_/services";

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Декодирование slug, если это кириллические символы
  const decodedSlug = decodeURIComponent(slug);

  const tag = await getTagByName(decodedSlug);

  if (!tag) {
    notFound();
  }

  // Выводим список статей, связанных с тегом
  return (
    <div className="container mx-auto p-4">
      <h1 className="mb-4 text-3xl font-bold">Статьи с тегом: {tag.tag}</h1>
      {tag.articleSlugs.length === 0 ? (
        <p>Нет статей с этим тегом.</p>
      ) : (
        <ul className="space-y-4">
          {tag.articleSlugs.map(async (slug) => {
            const post = await getPostBySlug(slug);
            if (!post) return null;

            return (
              <li
                key={slug}
                className="rounded-lg border bg-white p-4 shadow-sm transition-all hover:shadow-lg dark:bg-gray-800"
              >
                <h2 className="text-2xl font-semibold">
                  <Link
                    href={post.path}
                    className="font-semibold hover:text-red-500 hover:underline"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  {post.announce}
                </p>
              </li>
            );
          })}
        </ul>
      )}

      {/* Кнопка-ссылка ко всем тегам */}
      <div className="mt-8">
        <Link
          href="/tags"
          className="inline-block rounded-2xl bg-emerald-500 px-4 py-2 font-semibold text-white shadow-md transition hover:bg-emerald-600"
        >
          Смотреть все теги
        </Link>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const tags = await getTags();
  return tags.map((tag) => ({
    slug: tag.tag,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  // Декодируем slug для метаданных
  const decodedSlug = decodeURIComponent(slug);

  const tag = await getTagByName(decodedSlug);

  if (!tag) {
    return {
      title: "Тег не найден",
      description: "Тег не найден в системе.",
      keywords: ["не найден"],
    };
  }

  return {
    title: `Статьи с тегом: ${tag.tag}`,
    description: `Статьи, отмеченные тегом ${tag.tag}.`,
    keywords: [tag.tag],
  };
}
