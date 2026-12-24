"use client";

import React, { useState, useMemo } from 'react';
import Filters from './Filters';
import Rosette from './Rosette';
import LineArt from './LineArt';
import Image from 'next/image';

const CERT_TAXONOMY = [
  'AI',
  'Defensive',
  'Offensive',
  'AWS',
  'Cloud',
  'Azure',
  'Microsoft',
  'Threat Intelligence',
  'IT Service',
];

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
    <>
      <LineArt rows={["Certs"]} pattern="rosette" className="page-art" />
      <div className="wrap pt-16 md:pt-24 pb-28 md:pb-40">
        <p className="max-w-4xl font-wide text-[clamp(1.5rem,3vw,2.75rem)] leading-tight text-balance">
          Beyond the badges: a diligent and constant expansion of my tech-toolkit.
        </p>
        <p className="mt-4 mb-12 max-w-3xl text-xl leading-relaxed text-muted">
          A synthesis of practical skill and architectural knowledge — the foundation for building, securing, and scaling resilient systems.
        </p>
        <Filters
          label="Filter certifications by tag"
          tags={CERT_TAXONOMY}
          activeTags={activeTags}
          onToggleTag={toggleTag}
          tagCounts={tagCounts}
          onClear={() => setActiveTags([])}
        />
        <p aria-live="polite" className="mt-16 pb-4 text-lg">
          {filteredCerts.length} {filteredCerts.length === 1 ? "certification" : "certifications"}
        </p>
        {years.map((year) => (
          <section key={year} className="grid lg:grid-cols-[16rem_1fr] gap-x-10 gap-y-10 border-t-2 border-ink py-10 md:py-14">
            <h2 className="font-wide text-5xl md:text-6xl leading-none">{year}</h2>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-14">
              {filteredCerts.filter((cert) => cert.date.startsWith(year)).map((cert) => (
                <article key={cert.id}>
                  <div className="size-40">
                    {cert.badge ? (
                      <Image src={cert.badge} alt="" width={160} height={160} className="size-full object-contain object-left" />
                    ) : (
                      <Rosette seed={cert.id} mark={cert.mark} />
                    )}
                  </div>
                  <h3 className="mt-6 text-2xl font-bold leading-tight text-balance">{cert.name}</h3>
                  {cert.date.length > 4 && <p className="mt-2 text-muted">{cert.date}</p>}
                  {cert.description && <p className="mt-3 text-lg leading-relaxed text-muted">{cert.description}</p>}
                </article>
              ))}
            </div>
          </section>
        ))}
        {filteredCerts.length === 0 && <p className="border-t-2 border-ink py-16 text-xl text-muted">No certifications have this tag yet.</p>}
      </div>
    </>
  );
}
