import { ArrowUpRight } from "lucide-react";
import resume from "@/content/resume.json";

export default function Projects() {
  return (
    <ul className="border-t-2 border-ink">
      {resume.projects.map((project) => {
        const row = (
          <>
            <h3 className="font-wide text-3xl md:text-5xl">{project.name}</h3>
            <p className="max-w-md text-lg leading-relaxed text-muted group-hover:text-inherit">{project.description}</p>
            <span aria-hidden="true" className="hidden lg:block w-10 print:hidden">{project.href && <ArrowUpRight size={40} />}</span>
          </>
        );
        const layout = "group grid lg:grid-cols-[1fr_28rem_auto] gap-x-10 gap-y-3 lg:items-center py-8 md:py-10";
        return (
          <li key={project.name} className="border-b-2 border-ink">
            {project.href ? (
              <a href={project.href} className={`${layout} transition-colors duration-200 hover:bg-blue hover:text-white md:hover:px-8 md:transition-[padding,background-color,color]`}>{row}</a>
            ) : (
              <div className={layout.replace("group ", "")}>{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
