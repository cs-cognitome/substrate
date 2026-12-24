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
    <article className="pb-28 md:pb-40">
      <header className="post-lines border-b-2 border-ink">
        <div className="wrap py-10 md:py-16">
          <Link href="/research" className="inline-flex items-center gap-2 py-2 text-lg hover:text-blue transition-colors">
            <ArrowLeft size={20} /> All posts
          </Link>
          <h1 className="mt-12 md:mt-20 max-w-6xl font-wide text-[clamp(2.25rem,6.5vw,6rem)] leading-[1.02] text-balance">{post.data.title}</h1>
          <time className="block mt-8 text-xl">{post.data.date}</time>
        </div>
      </header>
      <div className="wrap pt-14 md:pt-20">
        <div className="prose-post">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </div>
    </article>
  );
}
