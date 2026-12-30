// ═══════════════════════════════════════════════════════════
//  HABILIDADES
//  Cada item: { label, icon? }
//   • label: texto visible (string o { es, en })
//   • icon:  opcional. Si lo omites, se busca un icono por el label.
//            Los disponibles están en src/lib/icons.jsx
// ═══════════════════════════════════════════════════════════
export const technologies = [
  { label: "Python" }, { label: "JavaScript" }, { label: "PHP" },
  { label: "HTML" }, { label: "CSS" }, { label: "React" },
  { label: "FastAPI" }, { label: "Django" }, { label: "Tailwind" },
  { label: "MySQL" }, { label: "Redis" }, { label: "MongoDB" },
  { label: "Git" }, { label: "GitHub" }, { label: "Docker" }, { label: "Linux" },
];

export const ai = [
  { icon: "robot", label: { es: "Fine-tuning de LLMs", en: "LLM fine-tuning" } },
  { icon: "brain", label: { es: "Machine Learning (regresión)", en: "Machine Learning (regression)" } },
  { icon: "chart", label: { es: "Análisis de datos con Python", en: "Data analysis with Python" } },
];

// flag: código de país de 2 letras (MX, US, JP, FR, DE...). percent: 0–100
export const languages = [
  { flag: "MX", label: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" }, percent: 100, bar: "bg-green-500" },
  { flag: "US", label: { es: "Inglés", en: "English" }, level: { es: "B2", en: "B2" }, percent: 70, bar: "bg-blue-500" },
  { flag: "JP", label: { es: "Japonés", en: "Japanese" }, level: { es: "Básico (≈ N5)", en: "Basic (≈ N5)" }, percent: 15, bar: "bg-red-500" },
];

export const security = [
  { icon: "bug", label: { es: "Hacking ético", en: "Ethical hacking" } },
  { icon: "shield", label: { es: "Vulnerabilidades web", en: "Web vulnerabilities" } },
  { icon: "search", label: "OSINT" },
  { icon: "network", label: { es: "Redes", en: "Networking" } },
  { icon: "lock", label: "Pentesting" },
  { label: "Wireshark" },
  { icon: "kali", label: "Kali Linux" },
];
