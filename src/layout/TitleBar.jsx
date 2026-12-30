import { useEffect, useRef, useState } from "react";
import { VscVscode, VscSearch } from "react-icons/vsc";
import { useStore } from "../store";
import { useI18n } from "../i18n";
import { FILES } from "../files";
import { profile } from "../data/profile";
import { downloadCv, openExternal } from "../lib/actions";
import LangToggle from "./LangToggle";

export default function TitleBar() {
  const { lang, t } = useI18n();
  const m = t.menus;
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const { openFile, closeTab, toggleSidebar, toggleTerminal, openPalette } = useStore.getState();

  useEffect(() => {
    if (!open) return;
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(null);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const menus = [
    { key: "file", label: m.file, items: [
      { label: m.openFile, shortcut: "Ctrl+P", action: () => openPalette("files") },
      { label: m.downloadCv, action: () => downloadCv(lang) },
      { sep: true },
      { label: m.closeEditor, action: () => useStore.getState().activeTab && closeTab(useStore.getState().activeTab) },
    ]},
    { key: "view", label: m.view, items: [
      { label: m.commandPalette, shortcut: "F1", action: () => openPalette("commands") },
      { label: m.explorer, shortcut: "Ctrl+B", action: toggleSidebar },
      { label: m.toggleTerminal, shortcut: "Ctrl+`", action: toggleTerminal },
    ]},
    { key: "go", label: m.go, items: FILES.map((f) => ({ label: f.name, action: () => openFile(f.id) })) },
    { key: "terminal", label: m.terminal, items: [
      { label: m.toggleTerminal, shortcut: "Ctrl+`", action: toggleTerminal },
    ]},
    { key: "help", label: m.help, items: [
      { label: m.github, action: () => openExternal(profile.github) },
      { label: m.sourceCode, action: () => openExternal(profile.repo) },
    ]},
  ];

  return (
    <header className="h-9 shrink-0 flex items-center gap-1 px-2 bg-vsc-activity border-b border-vsc-border select-none text-xs">
      <VscVscode size={18} className="text-sky-400 mx-1 shrink-0" aria-hidden="true" />

      <nav ref={ref} className="hidden md:flex items-center" aria-label="Menu">
        {menus.map((menu) => (
          <div key={menu.key} className="relative">
            <button
              onClick={() => setOpen(open === menu.key ? null : menu.key)}
              onMouseEnter={() => open && setOpen(menu.key)}
              aria-haspopup="menu"
              aria-expanded={open === menu.key}
              className={`px-2 h-7 rounded-sm hover:bg-vsc-hover ${open === menu.key ? "bg-vsc-hover" : ""}`}
            >
              {menu.label}
            </button>
            {open === menu.key && (
              <div role="menu" className="absolute left-0 top-full z-[60] min-w-56 bg-vsc-sidebar border border-vsc-border shadow-xl py-1">
                {menu.items.map((it, i) =>
                  it.sep ? (
                    <div key={i} className="my-1 border-t border-vsc-border" />
                  ) : (
                    <button
                      key={it.label}
                      role="menuitem"
                      onClick={() => { setOpen(null); it.action(); }}
                      className="w-full flex justify-between gap-6 px-3 py-1.5 text-left hover:bg-vsc-selected"
                    >
                      <span>{it.label}</span>
                      <span className="text-vsc-muted">{it.shortcut}</span>
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        ))}
      </nav>

      <button
        onClick={() => openPalette("files")}
        className="mx-auto flex items-center gap-2 h-6 w-[min(32rem,45vw)] px-3 rounded-sm bg-vsc-hover border border-vsc-border text-vsc-muted hover:text-white"
      >
        <VscSearch aria-hidden="true" />
        <span className="truncate">{profile.name}</span>
      </button>

      <LangToggle />
    </header>
  );
}
