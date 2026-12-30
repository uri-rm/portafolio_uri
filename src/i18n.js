import { useStore } from "./store";
import { ui } from "./data/ui";

// Elige el idioma de un valor: { es, en } → string. Si ya es string, lo devuelve igual.
export function pick(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[lang] ?? value.en ?? value.es ?? "";
  }
  return value ?? "";
}

// Hook que usan todos los componentes:
//   const { lang, t, tr } = useI18n();
//   t  → textos de la interfaz (data/ui.js)
//   tr → traduce un valor { es, en } de los archivos de /data
export function useI18n() {
  const lang = useStore((s) => s.lang);
  return { lang, t: ui[lang], tr: (value) => pick(value, lang) };
}
