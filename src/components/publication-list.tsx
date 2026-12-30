"use client";

import { useState } from "react";
import { PublicationItem } from "@/components/publication-item";
import { citation, publications, pubTypes, type Publication, type PubType } from "@/lib/publications";

export function PublicationList() {
  const [type, setType] = useState<PubType | "all">("all");
  const [query, setQuery] = useState("");

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = publications.filter((p) => {
    if (type !== "all" && p.type !== type) return false;
    const text = citation(p).toLowerCase();
    return terms.every((t) => text.includes(t));
  });

  return (
    <>
      <div className="filters">
        <input
          type="search"
          className="field"
          style={{ maxWidth: "24rem" }}
          placeholder="Search title, author, venue or year"
          aria-label="Search publications"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {[{ id: "all" as const, label: "All" }, ...pubTypes].map((t) => (
            <button key={t.id} type="button" className="chip" aria-pressed={type === t.id} onClick={() => setType(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {matches.length} publications shown
      </p>

      {matches.length === 0 && (
        <p>
          No publications match that search.{" "}
          <button
            type="button"
            className="link"
            onClick={() => {
              setQuery("");
              setType("all");
            }}
          >
            Show all publications
          </button>
        </p>
      )}

      {pubTypes.map((t) => {
        const group = matches.filter((p) => p.type === t.id);
        if (group.length === 0) return null;
        return (
          <section key={t.id} id={t.anchor} className="mb-14">
            <h2 className="section-title mb-5">{t.label}</h2>
            <ul>
              {group.map((p) => (
                <PublicationItem key={p.title + p.venue} pub={p} actions={<Actions pub={p} />} />
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

function Actions({ pub }: { pub: Publication }) {
  const [label, setLabel] = useState("Copy citation");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(citation(pub));
      setLabel("Citation copied");
    } catch {
      setLabel("Couldn’t copy");
    }
    setTimeout(() => setLabel("Copy citation"), 2000);
  };
  return (
    <div className="pub-actions muted">
      {pub.doi && <span className="inline-flex min-h-[36px] items-center">doi: {pub.doi}</span>}
      {/* A submitted paper has nothing to cite yet */}
      {pub.note !== "Submitted" && (
        <button type="button" className="link" onClick={copy} aria-live="polite">
          {label}
        </button>
      )}
    </div>
  );
}
