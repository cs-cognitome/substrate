import { site } from "@/utils/site";

const links = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Email", href: site.email && `mailto:${site.email}` },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border print:hidden">
      <div className="wrap py-8 flex flex-col sm:flex-row gap-4 sm:items-center justify-between font-mono text-sm text-muted">
        <span>© {new Date().getFullYear()} {site.name || "[Your name]"}</span>
        <div className="flex gap-8">
          {links.map((link) =>
            link.href ? (
              <a key={link.label} href={link.href} className="py-2 text-foreground hover:text-primary transition-colors">
                {link.label}
              </a>
            ) : (
              <span key={link.label} className="py-2">[{link.label}]</span>
            )
          )}
        </div>
      </div>
    </footer>
  );
}
