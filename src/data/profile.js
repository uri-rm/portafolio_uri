// ═══════════════════════════════════════════════════════════
//  TUS DATOS PERSONALES
//  Todo texto visible usa { es: "...", en: "..." }.
//  Si un texto no cambia entre idiomas (un nombre, una empresa),
//  puedes poner un string normal: "Mi empresa".
// ═══════════════════════════════════════════════════════════
export const profile = {
  name: "Uriel Rubio Martínez",
  handle: "uriel", // aparece en la terminal: uriel@portfolio
  role: { es: "Desarrollador backend e IA", en: "Backend & AI developer" },
  focus: [
    { es: "backend", en: "backend" },
    { es: "IA aplicada", en: "applied AI" },
    { es: "ciberseguridad", en: "cybersecurity" },
  ],
  status: {
    es: "Buscando mi primer trabajo",
    en: "Looking for my first job",
  },
    about: {
      intro: {
        es: "Soy originario de la CDMX, pero vivo en La Paz, B.C.S., y estoy a punto de terminar Ingeniería en Desarrollo de Software. Lo que me define es que no me gusta quedarme en lo que ya sé: cuando domino algo, busco el siguiente reto. Así pasé de hacer sistemas web a construir APIs, entrenar modelos de lenguaje y meterme en ciberseguridad, casi siempre aprendiendo por mi cuenta. Para mí un proyecto nuevo no es una carga, es una oportunidad de aprender algo que no sabía ayer.",
        en: "I was born in Mexico City, but I live in La Paz, B.C.S., and I'm about to finish my degree in Software Development Engineering. What defines me is that I don't like standing still: once I get comfortable with something, I look for the next challenge. That's how I went from building web systems to building APIs, training language models, and getting into cybersecurity, mostly learning on my own. To me, a new project isn't a burden, it's a chance to learn something I didn't know yesterday.",
      },
      looking: {
        es: "Egreso en febrero de 2027 y busco mi primera oportunidad profesional: un equipo con retos reales donde pueda aportar desde el inicio y seguir creciendo junto a gente con más experiencia.",
        en: "I graduate in February 2027 and I'm looking for my first professional opportunity: a team with real challenges where I can contribute from the start and keep growing alongside more experienced people.",
      },
  },

    
  // Pon tus PDFs en la carpeta /public con estos nombres (o cambia las rutas).
  cv: { es: "https://uri-rm.github.io/portafolio_uri/cv-es.pdf", en: "https://uri-rm.github.io/portafolio_uri/cv-en.pdf" },

  github: "https://github.com/uri-rm",
  linkedin: "https://www.linkedin.com/in/uriel-rm",
  repo: "https://github.com/tuusuario/portafolio", // código de este portafolio

  // Página "contact". `icon` puede ser: email, github, linkedin, twitter,
  // instagram, whatsapp, discord (ver src/lib/icons.jsx para agregar más).
  contacts: [
    { icon: "email", label: "Email", value: "urielrubiomtz@gmail.com", href: "mailto:urielrubiomtz@gmail.com" },
    { icon: "github", label: "GitHub", value: "github.com/uri-rm", href: "https://github.com/uri-rm" },
    { icon: "linkedin", label: "LinkedIn", value: "linkedin.com/in/uriel-rm", href: "https://www.linkedin.com/in/uriel-rm" },
  ],
};