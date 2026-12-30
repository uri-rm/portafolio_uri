// Muestra un objeto como código JavaScript con números de línea.
function Value({ v }) {
  if (Array.isArray(v)) {
    return (
      <>
        {"["}
        {v.map((x, i) => (
          <span key={i}>
            {i > 0 && ", "}
            <Value v={x} />
          </span>
        ))}
        {"]"}
      </>
    );
  }
  if (typeof v === "boolean") return <span className="text-sky-400">{String(v)}</span>;
  if (typeof v === "number") return <span className="text-emerald-300">{v}</span>;
  return <span className="text-orange-300">{`"${v}"`}</span>;
}

export default function CodeBlock({ name = "developer", data }) {
  const lines = [
    <>
      <span className="text-sky-400">const</span> <span className="text-cyan-300">{name}</span>
      {" = {"}
    </>,
    ...Object.entries(data).map(([k, v]) => (
      <>
        {"  "}
        <span className="text-violet-300">{k}</span>
        {": "}
        <Value v={v} />
        {","}
      </>
    )),
    <>{"};"}</>,
  ];

  return (
    <div className="font-mono text-[13px] leading-6 bg-vsc-sidebar border border-vsc-border rounded-sm py-3 mb-8 overflow-x-auto">
      {lines.map((line, i) => (
        <div key={i} className="flex">
          <span className="w-10 shrink-0 select-none pr-4 text-right text-vsc-muted" aria-hidden="true">
            {i + 1}
          </span>
          <span className="whitespace-pre pr-4">{line}</span>
        </div>
      ))}
    </div>
  );
}
