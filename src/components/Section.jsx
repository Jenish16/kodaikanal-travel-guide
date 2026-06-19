export function Section({ id, eyebrow, title, description, children, className = "" }) {
  return (
    <section id={id} className={`section-anchor mx-auto max-w-7xl px-4 py-16 md:px-6 ${className}`}>
      <div className="mb-8 max-w-3xl">
        {eyebrow && <p className="text-sm font-black uppercase tracking-[0.18em] text-moss">{eyebrow}</p>}
        <h2 className="mt-2 text-4xl font-black text-bark md:text-5xl">{title}</h2>
        {description && <p className="mt-4 text-lg leading-8 text-forest/75">{description}</p>}
      </div>
      {children}
    </section>
  );
}
