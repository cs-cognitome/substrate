"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/utils/site";

const links = [
  { name: "About", path: "/whoami" },
  { name: "Blog", path: "/research" },
  { name: "Certifications", path: "/certs" },
  { name: "Resume", path: "/resume" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white print:hidden">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 md:h-18 pt-2 md:pt-0">
        <Link href="/" className="font-wide py-2 text-lg hover:text-blue transition-colors">
          {site.name}
        </Link>
        <div className="flex w-full md:w-auto justify-between md:gap-9">
          {links.map((link) => {
            const active = pathname?.startsWith(link.path);
            return (
              <Link
                key={link.path}
                href={link.path}
                aria-current={active ? "page" : undefined}
                className={`py-3 hover:text-blue transition-colors ${active ? "text-blue font-bold" : ""}`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
