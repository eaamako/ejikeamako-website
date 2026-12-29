export function Rows({ items }: { items: { title: string; detail: string; href?: string }[] }) {
  return (
    <dl className="rows">
      {items.map((item) => (
        <div key={item.title}>
          <dt>
            {item.href ? (
              <a href={item.href} className="link" target="_blank" rel="noopener noreferrer">
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </dt>
          <dd>{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
