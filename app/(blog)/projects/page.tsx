import ProjectCard from "app/components/project-card";
import { getProjects } from "./utils";

export default function Projects() {
  const projects = getProjects().filter((p) => p.metadata.hidden !== "true");

  return (
    <div>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
        my projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            title={project.metadata.title}
            summary={project.metadata.summary}
            url={project.metadata.url}
            image={project.metadata.image}
          />
        ))}
      </div>
    </div>
  );
}
