import ProjectCard from "app/components/project-card";
import { getProjects } from "./utils";

export const dynamic = "force-dynamic";

export default async function Projects() {
  const projects = (await getProjects()).filter((p) => !p.hidden);

  return (
    <div>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
        my projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            title={project.title}
            summary={project.summary}
            url={project.url}
            image={typeof project.image === "object" ? project.image?.url : undefined}
          />
        ))}
      </div>
    </div>
  );
}
