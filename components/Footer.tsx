import { site } from "@/utils/site";

export default function Footer() {
  return (
    <footer className="footer-lines bg-blue text-white print:hidden">
      <div className="wrap pt-20 pb-10 md:pt-32">
        {site.email && (
          <a href={`mailto:${site.email}`} className="font-wide block text-[clamp(0.85rem,4.5vw,4.5rem)] leading-tight underline decoration-2 md:decoration-4 underline-offset-[0.18em] hover:no-underline">
            {site.email}
          </a>
        )}
        <div className="mt-16 md:mt-28 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-lg">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <div className="flex gap-8">
            {site.github && <a href={site.github} className="py-2 hover:underline underline-offset-4">GitHub</a>}
            {site.linkedin && <a href={site.linkedin} className="py-2 hover:underline underline-offset-4">LinkedIn</a>}
          </div>
        </div>
      </div>
    </footer>
  );
}
