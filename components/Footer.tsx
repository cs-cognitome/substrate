import { site } from "@/utils/site";

const links = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Email", href: site.email && `mailto:${site.email}` },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-border/50 bg-black/80">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row gap-4 items-center justify-between font-mono text-xs text-gray-500">
        <span>© {new Date().getFullYear()} {site.name || "[Your name]"}</span>
        <div className="flex gap-6">
          {links.map((link) =>
            link.href ? (
              <a key={link.label} href={link.href} className="hover:text-primary transition-colors">
                {link.label}
              </a>
            ) : (
              <span key={link.label}>[{link.label}]</span>
            )
          )}
        </div>
      </div>
    </footer>
  );
}
