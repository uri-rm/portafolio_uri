// Piezas compartidas por todas las páginas.
export function Page({ children }) {
  return <div className="mx-auto w-full max-w-3xl px-5 sm:px-10 py-8">{children}</div>;
}

export function PageTitle({ children }) {
  return (
    <h1 className="text-3xl font-bold text-white pb-3 mb-8 border-b border-vsc-border">
      {children}
    </h1>
  );
}

export function Section({ title, description, children }) {
  return (
    <section className="mb-10">
      {title && <h2 className="text-xl font-semibold text-vsc-cyan mb-1">{title}</h2>}
      {description && (
        <p className="text-sm leading-relaxed text-vsc-muted mb-4 max-w-prose">{description}</p>
      )}
      {children}
    </section>
  );
}
