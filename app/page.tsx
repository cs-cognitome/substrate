import Link from "next/link";
import BlackHole from "@/components/BlackHole";
import DecipheringText from "@/components/DecipheringText";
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
    <div className="relative isolate overflow-hidden flex flex-col justify-end min-h-[max(calc(100svh-4rem),44rem)]">
      <div className="absolute inset-0 -z-10">
        <BlackHole />
        <div className="hero-shade absolute inset-0" />
      </div>

      <div className="wrap pb-10 md:pb-14 pt-[42svh] md:pt-40">
        <h1 aria-label={site.name} className="font-display font-black uppercase text-[clamp(3rem,15.6vw,11rem)] leading-[0.82] text-white">
          {site.name.split(" ").map((word) => (
            <span key={word} className="block">
              <DecipheringText text={word} speed={40} />
            </span>
          ))}
        </h1>

        <div className="mt-8 md:mt-12 grid lg:grid-cols-[auto_1fr] gap-x-20 gap-y-10 items-end">
          <div className="flex flex-wrap gap-3">
            <Link href="/whoami" className="btn btn-solid">INITIALIZE_PROFILE</Link>
            <Link href="/research" className="btn">VIEW_LOGS</Link>
          </div>

          <div className="lg:justify-self-end lg:max-w-2xl">
            <p className="font-mono text-lg md:text-xl text-primary">
              <span aria-hidden="true" className="cursor-block" />
              STATUS: AVAILABLE FOR OPERATIONS
            </p>
            <p className="mt-2 text-lg leading-relaxed text-foreground text-balance">
              Ready to secure your infrastructure and redefine your defence-in-depth strategy.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm text-muted">
              {showcaseTags.map((tag) => (
                <li key={tag.name}>
                  {tag.name} <span className="text-primary">{tag.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
