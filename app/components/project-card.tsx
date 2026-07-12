import Link from "next/link";
import Image from "next/image";

type ProjectCardProps = {
  title: string;
  summary?: string;
  url: string;
  image?: string;
};

export default function ProjectCard({
  title,
  summary,
  url,
  image,
}: ProjectCardProps) {
  const external = url.startsWith("http");

  return (
    <Link
      href={url}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex flex-col space-y-2 mb-4"
    >
      {image ? (
        <Image
          src={image}
          alt={title}
          width={640}
          height={360}
          className="rounded-lg w-full aspect-video object-cover"
        />
      ) : (
        <div className="rounded-lg w-full aspect-video bg-neutral-200 dark:bg-neutral-800" />
      )}
      <p className="text-neutral-900 dark:text-neutral-100 tracking-tight font-medium">
        {title.toLowerCase()}
      </p>
      <p className="text-neutral-600 dark:text-neutral-400">{summary}</p>
    </Link>
  );
}
