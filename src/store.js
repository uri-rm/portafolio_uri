import { create } from "zustand";

const LANG_KEY = "portfolio:lang";
const isMobile = () => typeof window !== "undefined" && window.innerWidth < 768;

function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "es" || saved === "en") return saved;
  } catch {
    /* sin acceso a localStorage: se usa el idioma del navegador */
  }
  const nav = typeof navigator !== "undefined" ? navigator.language || "en" : "en";
  return nav.toLowerCase().startsWith("es") ? "es" : "en";
}

// Estado global: idioma, pestañas abiertas, paneles y paleta de comandos.
export const useStore = create((set) => ({
  // ── idioma ──
  lang: initialLang(),
  setLang: (lang) => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignorar */
    }
    set({ lang });
  },

  // ── pestañas ──
  openTabs: ["about"],
  activeTab: "about",
  openFile: (id) =>
    set((s) => ({
      activeTab: id,
      openTabs: s.openTabs.includes(id) ? s.openTabs : [...s.openTabs, id],
      sidebarOpen: isMobile() ? false : s.sidebarOpen,
    })),
  closeTab: (id) =>
    set((s) => {
      const i = s.openTabs.indexOf(id);
      const openTabs = s.openTabs.filter((t) => t !== id);
      let activeTab = s.activeTab;
      if (activeTab === id) activeTab = openTabs[Math.min(i, openTabs.length - 1)] ?? null;
      return { openTabs, activeTab };
    }),

  // ── paneles ──
  sidebarOpen: !isMobile(),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  terminalOpen: !isMobile(),
  toggleTerminal: () => set((s) => ({ terminalOpen: !s.terminalOpen })),

  // ── paleta de comandos: null | "files" | "commands" ──
  palette: null,
  openPalette: (mode = "files") => set({ palette: mode }),
  closePalette: () => set({ palette: null }),
}));
