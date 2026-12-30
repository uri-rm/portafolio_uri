// ═══════════════════════════════════════════════════════════
//  EXPERIENCIA Y EDUCACIÓN
//  • Agregar: copia un bloque.  • Quitar: borra el bloque.
//  • Lo más reciente va primero.
//  • Si `work` queda vacío ([]), la página muestra un mensaje amable.
// ═══════════════════════════════════════════════════════════

export const work = [
  {
    title: { es: "Desarrollador de LLM para contaduría · Prácticas profesionales", en: "LLM Developer for Accounting · Professional Internship" },
    place: "MALMUR Technologies",
    period: { es: "septiembre 2026 – noviembre 2026", en: "September 2026 – November 2026" },
    description: {
      es: "Desarrollé un prototipo funcional de LLM para tareas contables mediante fine-tuning de Qwen3-30B. Al evaluarlo frente a la versión base, reduje los tiempos de respuesta de 3 minutos a menos de 1 en distintas tareas. Integré Qdrant, MinIO y Redis con APIs propias en Python, y creé scripts que ampliaron sus capacidades agénticas: ejecución de código, búsqueda web, manejo de archivos y consultas a bases de conocimiento. También diseñé y documenté las pruebas de evaluación y el proceso de integración, incorporé otros LLMs y desarrollé más APIs en Python.",
      en: "Developed a functional LLM prototype for accounting tasks by fine-tuning Qwen3-30B. Benchmarked it against the base model and cut response times from 3 minutes to under 1 across several tasks. Integrated Qdrant, MinIO, and Redis with custom Python APIs, and wrote scripts that extended the model's agentic capabilities: code execution, web search, file management, and knowledge-base queries. Also designed and documented the evaluation tests and the integration process, integrated additional LLMs, and developed more Python APIs.",
    },
  },
  {
    title: { es: "Desarrollador del sistema web de inventario · Servicio social", en: "Inventory Web System Developer · Social Service" },
    place: "Departamento de Informática, Congreso del Estado de BCS",
    period: { es: "octubre 2025 – mayo 2026", en: "October 2025 – May 2026" },
    description: {
      es: "Desarrollé una aplicación web de inventario con PHP, MySQL, HTML y CSS para el Departamento de Informática, que reemplazó un sistema de registro poco práctico y centralizó el control de sus equipos. Colaboré en un equipo para planear, diseñar la base de datos y entregar el sistema.",
      en: "Developed an inventory web application using PHP, MySQL, HTML, and CSS for the Department of Informatics at the Congress of the State of Baja California Sur. It replaced an impractical record-keeping system and centralized equipment management. Collaborated with a team to plan the project, design the database, and deliver the system.",
    },
  },
];

export const education = [
  {
    title: {
      es: "Ingeniería en Desarrollo de Software",
      en: "Software Development Engineering",
    },
    place: "Universidad Autónoma de Baja California Sur",
    period: { es: "2022 – feb. 2027", en: "2022 – Feb. 2027" },
    description: {
      es: "La universidad me dio las bases de programación y desarrollo, además de las optativas de ciberseguridad. Gran parte de lo demás, desde APIs hasta fine-tuning de LLMs, lo aprendí por mi cuenta con cursos y mucha práctica.",
      en: "The university gave me a foundation in programming and software development, as well as cybersecurity electives. Much of the rest, from APIs to LLM fine-tuning, I learned on my own through courses and plenty of hands-on practice.",
    },
  },
  {
    title: {
      es: "Bachillerato",
      en: "High School",
    },
    place: "Tecnológico de Monterrey, Campus Santa Fe",
    period: { es: "2019 – 2022", en: "2019 – 2022" },
    description: {
      es: "Cursé el bachillerato en el Tec de Monterrey, donde también llevé inglés como parte de mi formación.",
      en: "I completed high school at Tecnológico de Monterrey, where English was also part of my curriculum.",
    },
  },
];
