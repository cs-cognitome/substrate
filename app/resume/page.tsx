import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Code, FileText, FolderGit2, GraduationCap } from "lucide-react";
import DecipheringText from "@/components/DecipheringText";
import resume from "@/content/resume.json";
import { site } from "@/utils/site";

export const metadata: Metadata = {
  title: "Resume | AI Security Research & Engineering",
  description: "Experience, skills and projects across cyber security, IT support and AI.",
};

const heading = "text-xl font-mono text-white flex items-center gap-2";
const card = "p-5 border border-border/50 bg-surface rounded-lg";

export default function ResumePage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="border-b border-border pb-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-mono text-primary flex items-center gap-3">
            <FileText /> <DecipheringText text="resume" speed={30} />
          </h1>
          {site.resumePdf ? (
            <a href={site.resumePdf} download className="px-4 py-2 bg-primary text-black font-mono font-bold text-sm rounded hover:bg-primary/80 transition-colors">
              DOWNLOAD_PDF
            </a>
          ) : (
            <span className="px-4 py-2 border border-dashed border-border text-gray-500 font-mono text-sm rounded">[PDF download]</span>
          )}
        </div>
        <p className="text-xl font-bold text-white">{site.name || "[Your name]"}</p>
        <p className="text-gray-400 font-mono leading-relaxed">{resume.summary}</p>
      </div>

      <section className="space-y-6">
        <h2 className={heading}><Briefcase className="text-primary" /> Experience</h2>
        {resume.experience.map((job) => (
          <div key={job.organization} className={card}>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 font-mono">
              <h3 className="text-primary">{job.role}</h3>
              <span className="text-gray-500 text-sm shrink-0">{job.dates}</span>
            </div>
            <p className="text-white mt-1">{job.organization}</p>
            <p className="text-gray-500 text-sm">{job.context}</p>
            <ul className="mt-4 space-y-2 list-disc pl-5 text-sm text-gray-300 marker:text-primary">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className={heading}><Code className="text-primary" /> Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resume.skills.map((group) => (
            <div key={group.category} className={card}>
              <h3 className="text-primary font-mono text-sm mb-3">[{group.category}]</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="px-2 py-1 bg-black border border-border text-gray-300 text-xs font-mono rounded">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className={heading}><FolderGit2 className="text-primary" /> Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {resume.projects.map((project) => (
            <div key={project.name} className={card}>
              <h3 className="font-mono text-primary mb-2">
                {project.href ? <a href={project.href} className="hover:underline">{project.name}</a> : project.name}
              </h3>
              <p className="text-sm text-gray-400">{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className={heading}><GraduationCap className="text-primary" /> Education & Languages</h2>
        <div className={`${card} space-y-2 text-sm text-gray-300`}>
          <p>{resume.education}</p>
          <p>{resume.languages.join(" · ")}</p>
          <p>
            <Link href="/certs" className="text-primary font-mono hover:underline">View certifications</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
