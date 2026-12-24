"use client";

import React, { useState, useMemo } from 'react';
import { PostMetadata } from '@/utils/getPosts';
import ResearchFilters, { TAXONOMY } from './ResearchFilters';
import ResearchCard from './ResearchCard';
import PageHeader from './PageHeader';

export default function ResearchClient({ posts }: { posts: PostMetadata[] }) {
  const [activeTags, setActiveTags] = useState<string[]>([]);

  // Compute total counts for each tag globally
  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    TAXONOMY.forEach(tag => counts[tag] = 0);
    posts.forEach(post => {
      post.tags?.forEach(tag => {
        if (counts[tag] !== undefined) {
          counts[tag]++;
        }
      });
    });
    return counts;
  }, [posts]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      if (activeTags.length > 0) {
        const postTags = post.tags || [];
        const matches = activeTags.some(t => postTags.includes(t));
        if (!matches) return false;
      }
      return true;
    });
  }, [posts, activeTags]);

  const toggleTag = (tag: string) => {
    setActiveTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="wrap pb-24">
      <PageHeader title="research_logs" />

      <div className="grid lg:grid-cols-[17rem_1fr] gap-x-16 gap-y-12 items-start">
        <div className="lg:sticky lg:top-28 space-y-8">
          <div className="space-y-3 text-lg leading-relaxed">
            <p className="text-foreground">Mapping the inevitable entropy of &apos;secure&apos; systems.</p>
            <p className="text-muted">No warranties provided for the curious. Just some write-ups.</p>
          </div>
          <ResearchFilters
            activeTags={activeTags}
            onToggleTag={toggleTag}
            tagCounts={tagCounts}
            onClear={() => setActiveTags([])}
          />
        </div>

        <div>
          <p aria-live="polite" className="border-b border-border pb-4 font-mono text-sm text-muted">
            SHOWING <span className="text-primary">{filteredPosts.length}</span> LOG{filteredPosts.length !== 1 && "S"}
          </p>
          {filteredPosts.map((post) => (
            <ResearchCard key={post.slug} post={post} />
          ))}
          {filteredPosts.length === 0 && (
            <p className="py-20 font-mono text-muted">NO LOGS MATCH THE SPECIFIED VECTORS.</p>
          )}
        </div>
      </div>
    </div>
  );
}
