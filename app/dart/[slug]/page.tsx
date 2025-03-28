import { BookOpenIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPostWithNavigation } from "@/app/_lib_/services/posts";
import { NextPrevPageSection } from "@/app/entities/next_prev_page_section";
import { PageBreadcrumbs } from "@/app/entities/page_breadcrums";
import { PageHeader } from "@/app/entities/page_header";
import { PageSection } from "@/app/entities/page_section";
import { PostTechnicalBlock } from "@/app/entities/post_technical_block";
import { ProseContainer } from "@/app/entities/prose_container";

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
        <ProseContainer>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </ProseContainer>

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
