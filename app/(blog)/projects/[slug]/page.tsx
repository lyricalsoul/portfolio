import { notFound } from "next/navigation";
import { CustomMDX } from "app/components/mdx";
import { getProjects } from "app/(blog)/projects/utils";
import { baseUrl } from "app/sitemap";

export async function generateMetadata({ params }) {
  const slug = await params.slug;
  let project = getProjects().find((project) => project.slug === slug);
  if (!project) {
    return null;
  }

  let { title, summary: description, image } = project.metadata;
  let ogImage = image
    ? image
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
  let project = getProjects().find((project) => project.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <section>
      <h1 className="title font-semibold text-2xl tracking-tighter">
        {project.metadata.title}
      </h1>
      <p className="mt-2 mb-8 text-neutral-600 dark:text-neutral-400">
        {project.metadata.summary}
      </p>
      <article className="prose">
        <CustomMDX source={project.content} />
      </article>
    </section>
  );
}
