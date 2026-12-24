import type { Metadata } from "next";
import Link from "next/link";
import LineArt from "@/components/LineArt";
import PrintButton from "@/components/PrintButton";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import certs from "@/content/certs.json";
import resume from "@/content/resume.json";
import { site } from "@/utils/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, skills and projects across cyber security, IT support and AI.",
};

// Sets the figures in a sentence in bold so results stand out when skimming.
function Figures({ text }: { text: string }) {
  return text.split(/((?<!Microsoft )\b\d[\d,]*%?)/).map((part, i) => (i % 2 ? <strong key={i} className="text-blue">{part}</strong> : part));
}

export default function ResumePage() {
  return (
    <>
      <LineArt rows={["Resume"]} pattern="blinds" className="page-art print:hidden" />
      <div className="wrap pb-28 md:pb-40">
        <header className="py-16 md:py-24 grid lg:grid-cols-[1fr_auto] gap-10 items-end">
          <div className="max-w-4xl">
            <p className="font-wide text-3xl md:text-5xl">{site.name}</p>
            <p className="mt-6 text-xl md:text-2xl leading-relaxed text-pretty">{resume.summary}</p>
            <p className="hidden print:block">{[site.email, site.linkedin, site.github].filter(Boolean).join(", ")}</p>
          </div>
          {site.resumePdf ? <a href={site.resumePdf} download className="btn print:hidden">Download PDF</a> : <PrintButton />}
        </header>

        <section>
          <h2 className="section-title">Experience</h2>
          <div className="border-t-2 border-ink">
            {resume.experience.map((job) => (
              <article key={job.organization} className="grid md:grid-cols-[16rem_1fr] gap-x-10 gap-y-6 border-b-2 border-ink py-10 md:py-14">
                <div className="text-lg">
                  <p className="text-muted">{job.dates}</p>
                  <p className="mt-1 font-bold">{job.organization}</p>
                  <p className="text-muted">{job.context}</p>
                </div>
                <div>
                  <h3 className="font-wide text-2xl md:text-4xl text-balance">{job.role}</h3>
                  <ul className="mt-6 max-w-3xl list-disc pl-5 space-y-3 text-lg md:text-xl leading-relaxed marker:text-red">
                    {job.points.map((point) => <li key={point}><Figures text={point} /></li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pt-24 md:pt-32">
          <h2 className="section-title">Skills</h2>
          <Skills skills={resume.skills} />
        </section>

        <section className="pt-24 md:pt-32">
          <h2 className="section-title">Projects</h2>
          <Projects />
        </section>

        {/* On screen the certifications have their own page; the PDF lists them here. */}
        <section className="hidden print:block">
          <h2 className="section-title">Certifications</h2>
          <div>
            {certs.map((cert) => <p key={cert.id}>{cert.name}, {cert.date.slice(0, 4)}</p>)}
          </div>
        </section>

        <section className="pt-24 md:pt-32">
          <h2 className="section-title">Education and languages</h2>
          <div className="space-y-2 text-xl leading-relaxed">
            <p>{resume.education}</p>
            <p className="text-muted">{resume.languages.join(", ")}</p>
          </div>
          <Link href="/certs" className="btn btn-light mt-10 print:hidden">See the certifications</Link>
        </section>
      </div>
    </>
  );
}
