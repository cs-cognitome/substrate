"use client";

import React, { useState, useMemo } from 'react';
import { PostMetadata } from '@/utils/getPosts';
import Filters from './Filters';
import ResearchCard from './ResearchCard';
import LineArt from './LineArt';

const TAXONOMY = [
  'Random Thoughts Out Loud',
  'GenAI & LLMs',
  'AI Ethics',
  'Drones',
  'Privacy & Anonymity',
  'Studying Notes',
];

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
    <>
      <LineArt rows={["Blog"]} pattern="diagonal" className="page-art" />
      <div className="wrap pt-16 md:pt-24 pb-28 md:pb-40">
        <p className="max-w-4xl font-wide text-[clamp(1.5rem,3vw,2.75rem)] leading-tight text-balance">
          Mapping the inevitable entropy of &apos;secure&apos; systems.
        </p>
        <p className="mt-4 mb-12 text-xl text-muted">No warranties provided for the curious. Just some write-ups.</p>
        <Filters
          label="Filter posts by topic"
          tags={TAXONOMY}
          activeTags={activeTags}
          onToggleTag={toggleTag}
          tagCounts={tagCounts}
          onClear={() => setActiveTags([])}
        />
        <p aria-live="polite" className="mt-16 pb-4 border-b-2 border-ink text-lg">
          {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}
        </p>
        {filteredPosts.map((post) => <ResearchCard key={post.slug} post={post} />)}
      </div>
    </>
  );
}
