import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "../store";
import { useI18n } from "../i18n";
import { FILES } from "../files";
import { profile } from "../data/profile";
import { downloadCv, openExternal } from "../lib/actions";
import FileIcon from "../ui/FileIcon";

// Ctrl+P → archivos · F1 o Ctrl+Shift+P → comandos (o escribe ">" en la caja)
function Palette({ initialMode }) {
  const { t } = useI18n();
  const { closePalette, openFile, toggleTerminal, toggleSidebar, setLang } = useStore.getState();
  const [query, setQuery] = useState(initialMode === "commands" ? ">" : "");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => inputRef.current?.focus(), []);

  const cmd = t.commands;
  const commands = [
    { label: cmd.terminal, hint: "Ctrl+`", run: toggleTerminal },
    { label: cmd.sidebar, hint: "Ctrl+B", run: toggleSidebar },
    { label: cmd.toES, run: () => setLang("es") },
    { label: cmd.toEN, run: () => setLang("en") },
    { label: cmd.cv, run: () => downloadCv(useStore.getState().lang) },
    { label: cmd.github, run: () => openExternal(profile.github) },
    { label: cmd.linkedin, run: () => openExternal(profile.linkedin) },
  ];
  const files = FILES.map((f) => ({ label: f.name, ext: f.ext, hint: t.palette.file, run: () => openFile(f.id) }));

  const isCmd = query.startsWith(">");
  const q = (isCmd ? query.slice(1) : query).trim().toLowerCase();
  const items = (isCmd ? commands : files).filter((i) => i.label.toLowerCase().includes(q));
  const safeIndex = Math.min(index, Math.max(items.length - 1, 0));

  const run = (item) => {
    if (!item) return;
    closePalette();
    item.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") closePalette();
    else if (e.key === "ArrowDown") { e.preventDefault(); setIndex((safeIndex + 1) % Math.max(items.length, 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIndex((safeIndex - 1 + items.length) % Math.max(items.length, 1)); }
    else if (e.key === "Enter") run(items[safeIndex]);
  };

  return (
    <motion.div
      key="backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[1000] flex items-start justify-center pt-[10vh] px-3 bg-black/40"
      onMouseDown={(e) => e.target === e.currentTarget && closePalette()}
    >
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-[min(40rem,100%)] bg-vsc-sidebar border border-vsc-border shadow-2xl"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
          onKeyDown={onKeyDown}
          placeholder={t.palette.placeholder}
          spellCheck={false}
          aria-controls="palette-list"
          className="w-full px-3 py-2 bg-vsc-editor border-b border-vsc-border text-sm text-white outline-hidden placeholder:text-vsc-muted"
        />
        <ul id="palette-list" role="listbox" className="max-h-72 overflow-auto py-1">
          {items.length === 0 && <li className="px-3 py-2 text-sm text-vsc-muted">{t.palette.empty}</li>}
          {items.map((item, i) => (
            <li key={item.label} role="option" aria-selected={i === safeIndex}>
              <button
                onClick={() => run(item)}
                onMouseMove={() => setIndex(i)}
                tabIndex={-1}
                className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm text-left ${i === safeIndex ? "bg-vsc-selected text-white" : ""}`}
              >
                {item.ext && <FileIcon ext={item.ext} />}
                <span className="flex-1">{item.label}</span>
                {item.hint && <span className="text-xs text-vsc-muted">{item.hint}</span>}
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export default function CommandPalette() {
  const mode = useStore((s) => s.palette);
  // `key` reinicia el estado cada vez que se abre
  return (
    <AnimatePresence>
      {mode && <Palette key={mode} initialMode={mode} />}
    </AnimatePresence>
  );
}
