import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PostCard } from "@/components/post-card";
import { posts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Writing",
  description: "Plain-language articles on battery scheduling, smart inverters, and communication networks in modern power grids.",
};

export default function BlogIndex() {
  return (
    <PageShell title="Writing" lead="Plain-language articles about my research and what it means for modern power systems.">
      <div className="grid gap-12 md:grid-cols-2">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} as="h2" />
        ))}
      </div>
      <p className="muted mt-14 max-w-[62ch]">
        Coming next: “Navigating the Ph.D. Journey,” on balancing research, teaching, conferences, and mental health.
      </p>
    </PageShell>
  );
}
