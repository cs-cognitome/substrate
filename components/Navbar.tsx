"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Terminal } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: '~/whoami', path: '/whoami' },
    { name: '~/research', path: '/research' },
    { name: '~/certs', path: '/certs' },
    { name: '~/resume', path: '/resume' },
  ];

  return (
    <nav className="w-full bg-background/85 backdrop-blur-md print:hidden sticky top-0 z-50">
      <div className="wrap pt-3 md:py-0 md:h-16 flex flex-col md:flex-row md:items-center justify-between gap-0 md:gap-6 font-mono text-sm">
        <Link href="/" className="flex items-center gap-2 min-w-0 text-primary hover:text-primary-dim transition-colors group">
          <Terminal size={18} className="shrink-0 group-hover:animate-pulse" />
          <span className="hidden md:inline truncate">visitor@root:~$ {pathname === '/' ? '' : pathname}</span>
          <span className="md:hidden truncate">~$ {pathname === '/' ? '' : pathname}</span>
          <span className="w-2 h-4 shrink-0 bg-primary animate-pulse inline-block ml-1"></span>
        </Link>
        <div className="flex justify-between md:justify-end gap-1 md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`transition-colors font-mono text-[13px] md:text-sm py-2 md:px-2 ${
                pathname?.startsWith(link.path)
                  ? 'text-primary underline underline-offset-8 decoration-2'
                  : 'text-foreground hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
      {/* Animated energy line */}
      <div className="nav-energy-line" />
    </nav>
  );
}
