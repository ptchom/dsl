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
import {
  NextPrevPageSection,
  PageBreadcrumbs,
  PageHeader,
  PageSection,
  PostTechnicalBlock,
  ProseContainer,
} from "@/app/components/entities";
import { PostSkeleton } from "@/app/components/entities/skeletons";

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
          backLink={post.category?.toLowerCase()}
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
  return {
    title: "test",
    description : "test",
  };
}
