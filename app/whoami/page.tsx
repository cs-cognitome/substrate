import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SkillTable from "@/components/SkillTable";
import resume from "@/content/resume.json";

export const metadata: Metadata = { title: "whoami" };

export default function WhoAmI() {
  return (
    <div className="wrap pb-24">
      <PageHeader title="whoami">
        <p className="mt-8 max-w-4xl text-xl md:text-3xl leading-snug text-foreground text-pretty">
          I work in IT and security, and I&apos;m studying how AI systems get attacked and how to defend them.
        </p>
      </PageHeader>

      <section>
        <h2 className="section-title">Technical Arsenal</h2>
        <SkillTable skills={resume.skills} />
      </section>

      <section className="mt-20 md:mt-28">
        <h2 className="section-title">Operational History</h2>
        <ol className="relative">
          {resume.experience.map((job, i) => (
            <li key={job.organization} className="relative grid md:grid-cols-[17rem_1fr] gap-x-8 pl-10 md:pl-0 pb-14 last:pb-0">
              {/* Commit graph: one node per job, joined by a line */}
              <span aria-hidden="true" className="absolute left-[5px] md:left-[17.5rem] top-2 bottom-[-0.5rem] w-0.5 bg-primary/40 [li:last-child>&]:hidden" />
              <span
                aria-hidden="true"
                className={`absolute left-0 md:left-[calc(17.5rem-5px)] top-2 size-3 ${i === 0 ? "bg-primary shadow-[0_0_18px_2px_#00ff66]" : "bg-background border-2 border-primary"}`}
              />
              <p className="font-mono text-sm leading-7 text-primary">{job.dates}</p>
              <div className="md:pl-10">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{job.role}</h3>
                <p className="mt-2 text-lg text-foreground">{job.organization}</p>
                <p className="text-lg text-muted">{job.context}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
