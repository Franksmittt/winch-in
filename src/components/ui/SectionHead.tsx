import type { ReactNode } from "react";

export default function SectionHead({
  eyebrow,
  title,
  body,
  cta,
  id,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        {eyebrow ? <p className="text-sm font-bold uppercase tracking-wider text-red-700">{eyebrow}</p> : null}
        <h2 id={id} className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          {title}
        </h2>
        {body ? <p className="mt-3 text-base text-slate-700 md:text-lg">{body}</p> : null}
      </div>
      {cta}
    </div>
  );
}
