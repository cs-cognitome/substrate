import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PrintButton from "@/components/PrintButton";
import SkillTable from "@/components/SkillTable";
import certs from "@/content/certs.json";
import resume from "@/content/resume.json";
import { site } from "@/utils/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, skills and projects across cyber security, IT support and AI.",
};

// Colours the figures in a sentence, the way an editor highlights numbers in code.
function Highlight({ text }: { text: string }) {
  return text.split(/((?<!Microsoft )\b\d[\d,]*%?)/).map((part, i) =>
    i % 2 ? <span key={i} className="font-mono text-primary">{part}</span> : part
  );
}

export default function ResumePage() {
  return (
    <div className="wrap pb-24">
      <PageHeader title="resume">
        <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
          <div className="max-w-3xl">
            <p className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{site.name || "[Your name]"}</p>
            <p className="mt-3 text-lg md:text-xl leading-relaxed text-foreground text-pretty">{resume.summary}</p>
            <p className="hidden print:block">{[site.email, site.linkedin, site.github].filter(Boolean).join(" · ")}</p>
          </div>
          {site.resumePdf ? (
            <a href={site.resumePdf} download className="btn btn-solid print:hidden">DOWNLOAD_PDF</a>
          ) : (
            <PrintButton />
          )}
        </div>
      </PageHeader>

      <section>
        <h2 className="section-title">Experience</h2>
        <div className="border-t border-border">
          {resume.experience.map((job) => (
            <article key={job.organization} className="grid md:grid-cols-[17rem_1fr] gap-x-8 gap-y-4 border-b border-border py-8 md:py-10">
              <div>
                <p className="font-mono text-sm leading-7 text-primary">{job.dates}</p>
                <p className="mt-1 text-lg font-bold text-foreground">{job.organization}</p>
                <p className="text-muted">{job.context}</p>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{job.role}</h3>
                <ul className="mt-5 space-y-3 text-lg leading-relaxed text-foreground">
                  {job.points.map((point) => (
                    <li key={point} className="grid grid-cols-[1.5rem_1fr]">
                      <span aria-hidden="true" className="font-mono text-dim">+</span>
                      <span><Highlight text={point} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 md:mt-28">
        <h2 className="section-title">Skills</h2>
        <SkillTable skills={resume.skills} />
      </section>

      <section className="mt-20 md:mt-28">
        <h2 className="section-title">Projects</h2>
        <div className="grid md:grid-cols-3 gap-x-10 border-t border-border">
          {resume.projects.map((project) => (
            <div key={project.name} className="py-8 border-b md:border-b-0 border-border">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {project.href ? (
                  <a href={project.href} className="inline-flex items-center gap-2 hover:text-primary transition-colors">
                    {project.name} <ArrowUpRight size={22} className="text-primary" />
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-muted"><Highlight text={project.description} /></p>
            </div>
          ))}
        </div>
      </section>

      {/* On screen the certifications have their own page; the PDF lists them here. */}
      <section className="hidden print:block">
        <h2 className="section-title">Certifications</h2>
        <div className="border-t border-border pt-3">
          {certs.map((cert) => (
            <p key={cert.id}>{cert.name}, {cert.date.slice(0, 4)}</p>
          ))}
        </div>
      </section>

      <section className="mt-20 md:mt-28">
        <h2 className="section-title">Education & Languages</h2>
        <div className="border-t border-border pt-8 grid md:grid-cols-[1fr_auto] gap-x-10 gap-y-6 text-lg text-foreground">
          <div className="space-y-2">
            <p>{resume.education}</p>
            <p className="text-muted">{resume.languages.join(", ")}</p>
          </div>
          <Link href="/certs" className="btn self-start print:hidden">View certifications</Link>
        </div>
      </section>
    </div>
  );
}
