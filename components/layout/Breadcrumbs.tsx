import Link from "next/link";

/** Visible breadcrumb trail. Keep it in step with breadcrumbSchema() on the same page. */
export default function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((item, index) => (
          <li key={item.name} className="flex min-w-0 items-center gap-1.5">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.path ? (
              <Link href={item.path} className="hover:text-text hover:underline transition-colors">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-text">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
