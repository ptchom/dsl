import { BookOpenIcon } from "@heroicons/react/24/solid";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Suspense } from "react";

import {
  getPostBySlug,
  getPostWithNavigation,
  getPublishedPosts,
} from "@/app/_lib_/services/posts";
import { NextPrevPageSection } from "@/app/components/entities/next_prev_page_section";
import { PageBreadcrumbs } from "@/app/components/entities/page_breadcrums";
import { PageHeader } from "@/app/components/entities/page_header";
import { PageSection } from "@/app/components/entities/page_section";
import { PostTechnicalBlock } from "@/app/components/entities/post_technical_block";
import { ProseContainer } from "@/app/components/entities/prose_container";
import { PostSkeleton } from "@/app/components/entities/skeletons/post_skeleton";

export default async function PostDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getPostWithNavigation(slug);

  if (!result) {
    notFound();
  }
  const { post, prevPost, nextPost } = result;
  if (!post) {
    notFound();
  }
  const overCategory = [post.category, post.level]
    .filter(Boolean)
    .map((item) => item?.toLowerCase())
    .join("/");
  return (
    <PageSection>
      <article>
        {/* Header with gradient and icon */}
        <PageHeader icon={BookOpenIcon} iconColor="text-yellow-300">
          <Link href={post.path} title={post.subtitle}>
            {post.title}
          </Link>
        </PageHeader>
        {/* Breadcrumbs */}
        <PageBreadcrumbs post={post} />
        {/* Content Section */}
        <Suspense fallback={<PostSkeleton />}>
          <ProseContainer>
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </ProseContainer>
        </Suspense>

        <PostTechnicalBlock post={post} />

        {/* Navigation Buttons */}
        <NextPrevPageSection
          prevPost={prevPost}
          nextPost={nextPost}
          backLink={overCategory}
        />
      </article>
    </PageSection>
  );
}

export async function generateStaticParams() {
  const posts = await getPublishedPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Статья не найдена",
      description: "К сожалению, статья не найдена. Попробуйте выбрать другую.",
    };
  }

  return {
    title: `${post.title} | раздел Dart`,
    description: post.description || "Читайте интересные статьи на DSL.BY",
    authors: [{ name: post.author || "Andrej Podlubnyj" }],
    keywords: [post.category || "", ...(post.tags || []), "войти в IT"].filter(
      Boolean,
    ),
    creator: post.author || "Andrej Podlubnyj",
    publisher: "DSL.BY - Digital Smart Learning",
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-icon.png",
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description || "Читайте интересные статьи на DSL.BY",
      siteName: "DSL.BY - Digital Smart Learning",
      images: post.images ? [post.images[0]] : ["/default-article-image.jpg"],
    },
  };
}
