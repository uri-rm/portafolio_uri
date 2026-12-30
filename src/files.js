import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

// ───────────────────────────────────────────────────────────
//  "ARCHIVOS" DEL PORTAFOLIO
//  Cada página es un archivo del explorador, con su pestaña.
//  Para agregar una página: crea el componente en /pages y añade una línea aquí.
// ───────────────────────────────────────────────────────────
export const FILES = [
  { id: "about", name: "about.md", ext: "md", Component: About },
  { id: "projects", name: "projects.json", ext: "json", Component: Projects },
  { id: "skills", name: "skills.ts", ext: "ts", Component: Skills },
  { id: "experience", name: "experience.md", ext: "md", Component: Experience },
  { id: "contact", name: "contact.json", ext: "json", Component: Contact },
];

export const FILE_MAP = Object.fromEntries(FILES.map((f) => [f.id, f]));

// Busca un archivo por id ("about"), nombre ("about.md") o ruta ("src/about.md").
export function findFile(query) {
  const q = query.trim().toLowerCase().replace(/^\.?\/?(src\/)?/, "").replace(/\/$/, "");
  return FILES.find((f) => f.id === q || f.name === q) || null;
}
