import Image from "next/image";
import type { Project } from "@/lib/site-data";

export function ProjectRow({ project, full = false }: { project: Project; full?: boolean }) {
  const { src, alt, width, height, fit } = project.image;
  return (
    <article className="project" id={full ? project.id : undefined}>
      <div className="project-img">
        <Image src={src} alt={alt} width={width} height={height} className={fit} sizes="(max-width: 800px) 92vw, 300px" />
      </div>
      <div>
        <h3>{full ? project.title : project.short}</h3>
        <p>{project.body}</p>
        <p className="finding">{project.finding}</p>
        {full && <p className="muted">Tools: {project.tools.join(", ")}</p>}
      </div>
    </article>
  );
}
