import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { highlight } from "sugar-high";
import { formatDate, getBlogPostBySlug } from "app/(blog)/blog/utils";
import { baseUrl } from "app/sitemap";

const jsxConverters = ({ defaultConverters }: { defaultConverters: Record<string, unknown> }) => ({
  ...defaultConverters,
  blocks: {
    Code: ({ node }: any) => (
      <pre>
        <code dangerouslySetInnerHTML={{ __html: highlight(node.fields.code) }} />
      </pre>
    ),
  },
});


export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const slug = await params.slug
  let post = await getBlogPostBySlug(slug);
  if (!post) {
    return null;
  }

  let { title, publishedAt: publishedTime, summary: description, image } = post;
  let imageUrl = typeof image === "object" ? image?.url : undefined;
  let ogImage = imageUrl
    ? imageUrl
    : `${baseUrl}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${baseUrl}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog(data) {
  const params = await data.params;
  let post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  let imageUrl = typeof post.image === "object" ? post.image?.url : undefined;

  return (
    <section>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            description: post.summary,
            image: imageUrl
              ? `${baseUrl}${imageUrl}`
              : `/og?title=${encodeURIComponent(post.title)}`,
            url: `${baseUrl}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: "Renan Martins",
            },
          }),
        }}
      />
      <h1 className="title font-semibold text-2xl tracking-tighter">
        {post.title}
      </h1>
      <div className="flex justify-between items-center mt-2 mb-8 text-sm">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {formatDate(post.publishedAt)}
        </p>
      </div>
      <article className="prose">
        <RichText data={post.content as any} converters={jsxConverters as any} />
      </article>
    </section>
  );
}
