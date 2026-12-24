import Link from "next/link";
import Image from "next/image";
import { PostMetadata } from "@/utils/getPosts";

export default function ResearchCard({ post }: { post: PostMetadata }) {
  return (
    <Link href={`/research/${post.slug}`} className="group grid md:grid-cols-[11rem_1fr] gap-x-10 gap-y-3 border-b-2 border-ink py-10 md:py-14">
      <time className="text-lg text-muted">{post.date}</time>
      <div>
        <h2 className="font-wide text-3xl md:text-5xl text-balance group-hover:text-blue transition-colors">{post.title}</h2>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">{post.excerpt}</p>
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
          {post.tags?.map((tag) => <span key={tag}>{tag}</span>)}
        </p>
        {post.image && <Image src={post.image} alt="" width={960} height={540} className="mt-8 w-full" />}
      </div>
    </Link>
  );
}
