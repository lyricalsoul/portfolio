import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { getProjectBySlug } from "app/(blog)/projects/utils";
import { baseUrl } from "app/sitemap";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const slug = await params.slug;
  let project = await getProjectBySlug(slug);
  if (!project) {
    return null;
  }

  let { title, summary: description, image } = project;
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
      url: `${baseUrl}/projects/${project.slug}`,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Project(data) {
  const params = await data.params;
  let project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <section>
      <h1 className="title font-semibold text-2xl tracking-tighter">
        {project.title}
      </h1>
      <p className="mt-2 mb-8 text-neutral-600 dark:text-neutral-400">
        {project.summary}
      </p>
      {Boolean(project.content) && (
        <article className="prose">
          <RichText data={project.content as any} />
        </article>
      )}
    </section>
  );
}
