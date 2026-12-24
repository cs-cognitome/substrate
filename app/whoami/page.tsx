import type { Metadata } from "next";
import LineArt from "@/components/LineArt";
import Skills from "@/components/Skills";
import resume from "@/content/resume.json";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <LineArt rows={["About"]} pattern="rings" className="page-art" />
      <div className="wrap pb-28 md:pb-40">
        <p className="py-16 md:py-28 max-w-6xl font-wide text-[clamp(1.75rem,4.4vw,4rem)] leading-[1.15] text-balance">
          I work in IT and security, and I&apos;m studying how AI systems get attacked and how to defend them.
        </p>

        <section>
          <h2 className="section-title">Skills</h2>
          <Skills skills={resume.skills} />
        </section>

        <section className="pt-24 md:pt-36">
          <h2 className="section-title">Work history</h2>
          <ol className="border-t-2 border-ink">
            {resume.experience.map((job) => (
              <li key={job.organization} className="grid md:grid-cols-[16rem_1fr] gap-x-10 gap-y-2 border-b-2 border-ink py-8 md:py-12">
                <p className="text-lg text-muted">{job.dates}</p>
                <div>
                  <h3 className="font-wide text-2xl md:text-4xl text-balance">{job.role}</h3>
                  <p className="mt-3 text-xl"><strong>{job.organization}.</strong> <span className="text-muted">{job.context}</span></p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
