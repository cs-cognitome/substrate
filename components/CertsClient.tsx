"use client";

import React, { useState, useMemo } from 'react';
import CertFilters from './CertFilters';
import PageHeader from './PageHeader';
import Image from 'next/image';

interface Cert {
  id: string;
  name: string;
  issuer?: string;
  date: string;
  description?: string;
  badge?: string;
  /** Short text shown in place of a badge image. */
  mark?: string;
  tags?: string[];
}

export default function CertsClient({ certs }: { certs: Cert[] }) {
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    certs.forEach(cert => {
      cert.tags?.forEach(tag => {
        counts[tag] = (counts[tag] || 0) + 1;
      });
    });
    return counts;
  }, [certs]);

  const filteredCerts = useMemo(() => {
    return certs.filter(cert => {
      if (activeTags.length > 0) {
        const certTags = cert.tags || [];
        return activeTags.some(t => certTags.includes(t));
      }
      return true;
    });
  }, [certs, activeTags]);

  const toggleTag = (tag: string) => {
    setActiveTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  // The list is already sorted newest first, so years come out in order.
  const years = [...new Set(filteredCerts.map((cert) => cert.date.slice(0, 4)))];

  return (
    <div className="wrap pb-24">
      <PageHeader title="certs" />

      <div className="grid lg:grid-cols-[17rem_1fr] gap-x-16 gap-y-12 items-start">
        <div className="lg:sticky lg:top-28 space-y-8">
          <div className="space-y-3 text-lg leading-relaxed">
            <p className="text-foreground">Beyond the badges: a diligent and constant expansion of my tech-toolkit.</p>
            <p className="text-muted">
              A synthesis of practical skill and architectural knowledge — the foundation for building, securing, and scaling resilient systems.
            </p>
          </div>
          <CertFilters
            activeTags={activeTags}
            onToggleTag={toggleTag}
            tagCounts={tagCounts}
            onClear={() => setActiveTags([])}
          />
        </div>

        <div>
          <p aria-live="polite" className="pb-4 font-mono text-sm text-muted">
            SHOWING <span className="text-primary">{filteredCerts.length}</span> CERT{filteredCerts.length !== 1 && "S"}
          </p>
          {years.map((year) => (
            <section key={year} className="border-t border-border pt-6 pb-14">
              <h2 className="font-display font-black text-6xl md:text-8xl leading-none text-primary">{year}</h2>
              <div className="mt-8 grid xl:grid-cols-2 gap-x-12 gap-y-10">
                {filteredCerts.filter((cert) => cert.date.startsWith(year)).map((cert) => (
                  <article key={cert.id} className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7rem_1fr] gap-5 sm:gap-6 items-start">
                    {cert.badge ? (
                      <Image src={cert.badge} alt="" width={112} height={112} className="w-full aspect-square object-contain" />
                    ) : (
                      <div aria-hidden="true" className="aspect-square grid place-content-center border border-primary/50 bg-surface font-display font-black text-xl sm:text-2xl leading-none text-center text-primary whitespace-pre-line">
                        {cert.mark}
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-bold tracking-tight leading-tight text-foreground">{cert.name}</h3>
                      {cert.date.length > 4 && <p className="mt-1 font-mono text-sm text-primary">{cert.date}</p>}
                      {cert.description && <p className="mt-2 leading-relaxed text-muted">{cert.description}</p>}
                      <p className="mt-3 flex flex-wrap gap-x-4 font-mono text-sm">
                        {cert.tags?.map((tag) => (
                          <span key={tag} className={activeTags.includes(tag) ? "text-primary" : "text-dim"}>#{tag}</span>
                        ))}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
          {filteredCerts.length === 0 && (
            <p className="py-20 font-mono text-muted border-t border-border">NO CERTS MATCH THE SPECIFIED VECTORS.</p>
          )}
        </div>
      </div>
    </div>
  );
}
