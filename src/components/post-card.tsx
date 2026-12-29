import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/site-data";

export function PostCard({ post, as: Heading = "h3" }: { post: Post; as?: "h2" | "h3" }) {
  return (
    <article className="post">
      <Link href={`/blog/${post.slug}`} className="grid gap-5">
        <span className="post-cover">
          <Image {...post.cover} alt={post.cover.alt} sizes="(max-width: 768px) 92vw, 560px" />
        </span>
        <Heading>{post.title}</Heading>
      </Link>
      <p className="-mt-2">{post.summary}</p>
      <p className="muted -mt-2">
        {post.date}, {post.readTime}
      </p>
    </article>
  );
}
