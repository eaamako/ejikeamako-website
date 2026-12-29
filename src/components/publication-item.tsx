import { type Publication, pubHref } from "@/lib/publications";

export function PublicationItem({ pub, actions }: { pub: Publication; actions?: React.ReactNode }) {
  const href = pubHref(pub);
  const [before, after] = pub.authors.split("Amako, E. A.");
  return (
    <li className="pub">
      <h3 className="pub-title">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="link">
            {pub.title}
          </a>
        ) : (
          pub.title
        )}
      </h3>
      <p className="pub-meta">
        {before}
        <strong>Amako, E. A.</strong>
        {after} ({pub.year}). <em>{pub.venue}</em>
        {pub.details && `, ${pub.details}`}
        {pub.note && (
          <>
            {". "}
            <span className="note">{pub.note}</span>
          </>
        )}
      </p>
      {actions}
    </li>
  );
}
