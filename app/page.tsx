import Link from "next/link";
import LineArt from "@/components/LineArt";
import Projects from "@/components/Projects";
import { site } from "@/utils/site";

export default function Home() {
  const showcaseTags = [
    { name: "Azure", count: 1 },
    { name: "Blue Team", count: 1 },
    { name: "AWS", count: 1 },
    { name: "CompTIA", count: 1 },
    { name: "arcX", count: 1 },
    { name: "HackTheBox", count: 8 },
    { name: "DataCamp", count: 1 },
  ];

  return (
    <>
      <LineArt rows={site.name.split(" ")} pattern="waves" className="h-[62svh] md:h-[calc(100svh-15.5rem)] min-h-96" />

      <section className="wrap py-10 lg:py-0 lg:min-h-44 grid md:grid-cols-[1fr_auto] gap-x-16 gap-y-8 items-center">
        <div>
          <p className="text-2xl md:text-3xl font-bold tracking-tight">Status: available for operations</p>
          <p className="mt-2 text-xl leading-relaxed text-muted text-balance">
            Ready to secure your infrastructure and redefine your defence-in-depth strategy.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/whoami" className="btn">About me</Link>
          <Link href="/research" className="btn btn-light">Read the blog</Link>
        </div>
      </section>

      <section className="wrap pt-16 md:pt-28">
        <h2 className="section-title">Projects</h2>
        <Projects />
      </section>

      <section className="wrap py-24 md:py-36">
        <h2 className="section-title">Certifications and labs</h2>
        <ul className="flex flex-wrap gap-x-[0.7em] gap-y-2 font-wide text-[clamp(1.75rem,5.4vw,5rem)] leading-tight">
          {showcaseTags.map((tag) => (
            <li key={tag.name}>
              {tag.name}<sup className="ml-1 text-[0.4em] text-red">{tag.count}</sup>
            </li>
          ))}
        </ul>
        <Link href="/certs" className="btn btn-light mt-12">See the certifications</Link>
      </section>
    </>
  );
}
