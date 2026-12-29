export function PageShell({
  title,
  lead,
  toc,
  prose = false,
  children,
}: {
  title: string;
  lead?: React.ReactNode;
  toc?: React.ReactNode;
  /** Long-form reading layout, used by blog posts. */
  prose?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1 className={`page-title ${title.length > 40 ? "page-title-long" : ""}`}>{title}</h1>
        {lead && <div className="page-lead">{lead}</div>}
      </header>
      <div className={`page-body ${toc ? "with-toc" : ""}`}>
        <div className={prose ? "mm-prose" : "min-w-0"}>{children}</div>
        {toc}
      </div>
    </div>
  );
}
