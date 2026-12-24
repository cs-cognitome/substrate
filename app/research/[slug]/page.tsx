import { getPostContent, getPostMetadata } from "@/utils/getPosts";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

export async function generateStaticParams() {
  const posts = getPostMetadata();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPostContent((await params).slug);
  return { title: post?.data.title, description: post?.data.excerpt };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const post = getPostContent(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="wrap pb-24">
      <header className="relative pt-10 pb-10 md:pt-16 md:pb-14">
        <div aria-hidden="true" className="horizon absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 -z-10" />
        <Link href="/research" className="inline-flex items-center gap-2 py-2 text-primary font-mono text-sm hover:text-foreground transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> RETURN_TO_LOGS
        </Link>
        <h1 className="mt-10 max-w-5xl text-4xl md:text-7xl font-bold tracking-tight leading-[1.02] text-balance text-foreground">{post.data.title}</h1>
        <time className="block mt-6 font-mono text-primary">{post.data.date}</time>
      </header>
      <div className="prose-log">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
