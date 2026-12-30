import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "./store";
import { useI18n } from "./i18n";
import { FILE_MAP } from "./files";
import { profile } from "./data/profile";
import TitleBar from "./layout/TitleBar";
import ActivityBar from "./layout/ActivityBar";
import Sidebar from "./layout/Sidebar";
import EditorTabs from "./layout/EditorTabs";
import Breadcrumbs from "./layout/Breadcrumbs";
import Terminal from "./layout/Terminal";
import StatusBar from "./layout/StatusBar";
import CommandPalette from "./layout/CommandPalette";
import Welcome from "./layout/Welcome";

export default function App() {
  const { lang, tr } = useI18n();
  const activeTab = useStore((s) => s.activeTab);
  const terminalOpen = useStore((s) => s.terminalOpen);
  const Active = activeTab ? FILE_MAP[activeTab].Component : null;

  // idioma del <html> y título de la pestaña del navegador
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${profile.name} · ${tr(profile.role)}`;
  }, [lang]);

  // atajos de teclado: Ctrl+P, F1 / Ctrl+Shift+P, Ctrl+B, Ctrl+`
  useEffect(() => {
    const onKey = (e) => {
      const s = useStore.getState();
      if (e.key === "F1") { e.preventDefault(); s.openPalette("commands"); return; }
      if (!(e.ctrlKey || e.metaKey)) return;
      const k = e.key.toLowerCase();
      if (k === "p") { e.preventDefault(); s.openPalette(e.shiftKey ? "commands" : "files"); }
      else if (k === "b") { e.preventDefault(); s.toggleSidebar(); }
      else if (e.key === "`") { e.preventDefault(); s.toggleTerminal(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="h-screen h-dvh flex flex-col overflow-hidden bg-vsc-editor text-vsc-text font-ui">
      <TitleBar />
      <div className="relative flex flex-1 min-h-0">
        <ActivityBar />
        <Sidebar />
        <div className="flex flex-1 min-w-0 flex-col">
          <EditorTabs />
          <Breadcrumbs />
          <main className="flex-1 min-h-0 overflow-auto bg-vsc-editor">
            <AnimatePresence mode="wait" initial={false}>
              {Active ? (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Active />
                </motion.div>
              ) : (
                <motion.div
                  key="welcome"
                  className="h-full"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Welcome />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
          <AnimatePresence initial={false}>
            {terminalOpen && <Terminal key="terminal" />}
          </AnimatePresence>
        </div>
      </div>
      <StatusBar />
      <CommandPalette />
    </div>
  );
}
