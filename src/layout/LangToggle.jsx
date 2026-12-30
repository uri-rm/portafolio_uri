import { useEffect, useRef, useState } from "react";
import * as Flags from "country-flag-icons/react/3x2";
import { useStore } from "../store";

const LANGS = [
  { code: "es", Flag: Flags.MX, label: "ES" },
  { code: "en", Flag: Flags.US, label: "EN" },
];

export default function LangToggle() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const lang = useStore((s) => s.lang);
  const setLang = useStore((s) => s.setLang);
  const current = LANGS.find((l) => l.code === lang);

  useEffect(() => {
    if (!open) return;
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-1.5 px-2 h-7 rounded-sm hover:bg-vsc-hover text-xs"
      >
        <current.Flag className="w-4 h-3 rounded-xs" aria-hidden="true" />
        {current.label}
        <span className="text-vsc-muted" aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 top-full mt-1 z-[60] bg-vsc-sidebar border border-vsc-border shadow-xl py-1 min-w-24">
          {LANGS.map((l) => (
            <li key={l.code}>
              <button
                role="option"
                aria-selected={l.code === lang}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`flex items-center gap-2 w-full px-3 py-1.5 text-xs hover:bg-vsc-selected ${l.code === lang ? "text-white" : "text-vsc-muted"}`}
              >
                <l.Flag className="w-4 h-3 rounded-xs" aria-hidden="true" />
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
