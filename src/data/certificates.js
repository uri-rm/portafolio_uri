// Agregar un certificado: copia un bloque y pon el PDF en public/certificates/.
// date: "YYYY-MM-DD" o "YYYY-MM". file: "" si aún no hay PDF.
export const certificates = [
  { id: "cisco-ccna", title: { es: "CCNA: Fundamentos de Conmutación, Enrutamiento y Redes Inalámbricas", en: "CCNA: Switching, Routing, and Wireless Essentials" }, issuer: "Cisco Networking Academy · UABCS", date: "2025-07-12", hours: null, file: "/certificates/cisco-ccna-switching-routing-wireless.pdf" },
  { id: "fastapi", title: { es: "Desarrollo de APIs con FastAPI", en: "Developing APIs with FastAPI" }, issuer: "MasterMIND", date: "2026-07-14", hours: 6, file: "/certificates/fastapi-apis.pdf" },
  { id: "ml-regresion", title: { es: "Machine Learning I: Regresión", en: "Machine Learning I: Regression" }, issuer: "MasterMIND", date: "2025-01-30", hours: 4, file: "/certificates/machine-learning-regresion.pdf" },
  { id: "hacking-wifi", title: { es: "Hacking de Redes Inalámbricas (WiFi)", en: "Wireless Network Hacking (WiFi)" }, issuer: "MasterMIND", date: "2024-06-28", hours: 4, file: "/certificates/hacking-wifi.pdf" },
  { id: "html-css", title: { es: "Crea páginas web con HTML y CSS", en: "Build Web Pages with HTML and CSS" }, issuer: "MasterMIND", date: "2024-06-24", hours: 11, file: "/certificates/html-css.pdf" },
  { id: "php", title: { es: "Todo sobre la web con PHP", en: "Everything About the Web with PHP" }, issuer: "MasterMIND", date: "2024-05-13", hours: 5, file: "/certificates/php-web.pdf" },
  { id: "hacking-etico", title: { es: "Introducción al Hacking Ético", en: "Introduction to Ethical Hacking" }, issuer: "MasterMIND", date: "2024-03-19", hours: 8, file: "/certificates/hacking-etico-introduccion.pdf" },
  { id: "nodejs", title: { es: "Fundamentos de Programación con Node.js", en: "Programming Fundamentals with Node.js" }, issuer: "MasterMIND", date: "2024-02-12", hours: 6, file: "/certificates/nodejs-fundamentos.pdf" },
  { id: "git", title: { es: "Git de noob a pro", en: "Git from Noob to Pro" }, issuer: "MasterMIND", date: "2024-08-09", hours: 3, file: "/certificates/git-de-noob-a-pro.pdf" },
  { id: "proteccion-red", title: { es: "Cómo protegerse en la red", en: "How to Protect Yourself Online" }, issuer: "MasterMIND", date: "2023-04-27", hours: 8, file: "/certificates/proteccion-en-la-red.pdf" },
  { id: "tottori-japones", title: { es: "Programa de Lengua y Cultura Japonesa (curso básico)", en: "Japanese Language and Culture Program (basic course)" }, issuer: "Tottori University", date: "2026-07", hours: null, file: "" },
];
