/** Section heading used across the modern pages: optional small eyebrow, large title, optional body. */
export default function Heading({ eyebrow, title, body, id, align = "left" }: { eyebrow?: string; title: string; body?: string; id?: string; align?: "left" | "center" }) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className="text-sm font-medium text-red-600">{eyebrow}</p> : null}
      <h2 id={id} className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-neutral-950 md:text-4xl">
        {title}
      </h2>
      {body ? <p className="mt-3 text-base leading-relaxed text-neutral-600">{body}</p> : null}
    </div>
  );
}
