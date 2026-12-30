import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PublicationList } from "@/components/publication-list";
import { socials } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Publications",
  description: "Journal papers, conference papers, posters, and the doctoral dissertation of Ejikeme A. Amako.",
};

export default function PublicationsPage() {
  const profiles = socials.slice(0, 3);
  return (
    <PageShell
      title="Publications"
      lead={
        <p>
          My full profiles are on{" "}
          {profiles.map((p, i) => (
            <span key={p.label}>
              <a href={p.href} className="link" target="_blank" rel="noopener noreferrer">
                {p.label}
              </a>
              {[", ", " and ", "."][i]}
            </span>
          ))}
        </p>
      }
    >
      <PublicationList />
      <p className="muted">Last updated December 30, 2026</p>
    </PageShell>
  );
}
