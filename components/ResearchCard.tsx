import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PostMetadata } from "@/utils/getPosts";

export default function ResearchCard({ post }: { post: PostMetadata }) {
  return (
    <Link href={`/research/${post.slug}`} className="group block border-b border-border py-8 md:py-10 hover:bg-surface transition-colors">
      <div className="flex flex-col-reverse sm:flex-row gap-6 justify-between">
        <div className="min-w-0">
          <time className="font-mono text-sm text-primary">{post.date}</time>
          <h2 className="mt-3 text-2xl md:text-4xl font-bold tracking-tight leading-tight text-balance text-foreground group-hover:text-primary transition-colors">
            {post.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{post.excerpt}</p>
        </div>
        {post.image && (
          <Image src={post.image} alt="" width={176} height={132} className="w-44 h-33 object-cover shrink-0" />
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 font-mono text-sm">
        <span className="flex flex-wrap gap-x-5 gap-y-1 text-muted">
          {post.tags?.map((tag) => <span key={tag}>#{tag}</span>)}
        </span>
        <span className="flex items-center gap-2 text-primary">
          READ_LOG <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
