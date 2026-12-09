import Image from "next/image";
import type { liveProjects } from "@/content/portfolio";

type Project = (typeof liveProjects)[number];

export function ProjectPreview({
  project,
  preload = false,
}: {
  project: Project;
  preload?: boolean;
}) {
  return (
    <a
      className="project-preview"
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} (new tab)`}
    >
      <span className="preview-chrome" aria-hidden="true">
        <span className="preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span>{new URL(project.url).hostname}</span>
        <span>↗</span>
      </span>
      <Image
        src={project.image}
        alt={project.imageAlt}
        width={1280}
        height={720}
        sizes="(max-width: 760px) 100vw, 55vw"
        preload={preload}
      />
      <span className="preview-caption">
        {project.previewLabel}
        <span aria-hidden="true">↗</span>
      </span>
    </a>
  );
}
