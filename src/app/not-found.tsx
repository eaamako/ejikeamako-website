import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell title="Page not found" lead="This page doesn’t exist, or it has moved.">
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the homepage
        </Link>
        <Link href="/publications" className="btn">
          Browse publications
        </Link>
      </div>
    </PageShell>
  );
}
