import Link from "next/link";

/** Plain link column. Colours come from the parent so it works on black and on light footers. */
export default function FooterList({
  title,
  links,
  titleClass = "text-white",
  linkClass = "hover:text-white",
}: {
  title: string;
  links: { label: string; href: string }[];
  titleClass?: string;
  linkClass?: string;
}) {
  return (
    <nav aria-label={title}>
      <h2 className={`text-sm font-semibold ${titleClass}`}>{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
