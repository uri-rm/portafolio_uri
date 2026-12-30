import {
  FaPython, FaJs, FaReact, FaDocker, FaGithub, FaLinux, FaCss3Alt, FaHtml5, FaNodeJs,
  FaVuejs, FaJava, FaPhp, FaGitAlt, FaDatabase, FaBug, FaShieldAlt, FaSearch,
  FaNetworkWired, FaLock, FaEnvelope, FaLinkedin, FaTwitter, FaInstagram, FaWhatsapp,
  FaDiscord, FaGoogle, FaRobot, FaBrain, FaChartLine, FaUser, FaUsers, FaGlobe,
  FaMobileAlt, FaServer, FaCloud, FaKey, FaPlug, FaStream, FaClock, FaAws,
  FaYoutube, FaChrome, FaMicrophone, FaPuzzlePiece, FaCube, FaHdd, FaCogs, FaDownload,
} from "react-icons/fa";
import {
  SiFastapi, SiMysql, SiTailwindcss, SiWireshark, SiKalilinux, SiMongodb, SiPostgresql,
  SiTypescript, SiDjango, SiPandas, SiNumpy, SiScikitlearn, SiSocketdotio, SiFlask,
  SiExpress, SiNextdotjs, SiRedis, SiMinio, SiQdrant, SiNginx, SiRabbitmq,
  SiApachekafka, SiCloudflare, SiVercel, SiStripe, SiSqlite, SiSupabase,
  SiFirebase, SiJsonwebtokens, SiSwagger, SiExpo, SiFfmpeg, SiGoogledrive,
} from "react-icons/si";

// ───────────────────────────────────────────────────────────
//  CATÁLOGO DE ICONOS
//  La clave se escribe en minúsculas y sin espacios, puntos ni guiones:
//  "Node.js" → "nodejs", "Tailwind CSS" → "tailwindcss".
//  Por eso en projects.js basta con escribir el nombre normal de la tecnología.
//
//  Para agregar un icono: impórtalo arriba y añade una línea abajo.
//  Buscador de iconos: https://react-icons.github.io/react-icons/
// ───────────────────────────────────────────────────────────
const REGISTRY = {
  // lenguajes / frameworks
  python: [FaPython, "text-blue-300"],
  javascript: [FaJs, "text-yellow-400"],
  typescript: [SiTypescript, "text-blue-400"],
  react: [FaReact, "text-cyan-400"],
  vue: [FaVuejs, "text-emerald-400"],
  nextjs: [SiNextdotjs, "text-white"],
  nodejs: [FaNodeJs, "text-green-500"],
  express: [SiExpress, "text-white"],
  java: [FaJava, "text-orange-400"],
  php: [FaPhp, "text-indigo-300"],
  html: [FaHtml5, "text-orange-500"],
  css: [FaCss3Alt, "text-blue-500"],
  tailwind: [SiTailwindcss, "text-cyan-400"],
  tailwindcss: [SiTailwindcss, "text-cyan-400"],
  fastapi: [SiFastapi, "text-teal-400"],
  django: [SiDjango, "text-emerald-500"],
  flask: [SiFlask, "text-white"],
  websockets: [SiSocketdotio, "text-white"],
  user: [FaUser, "text-sky-300"],
  users: [FaUsers, "text-sky-300"],
  browser: [FaGlobe, "text-cyan-300"],
  reactnative: [FaReact, "text-cyan-400"],
  expo: [SiExpo, "text-white"],
  youtube: [FaYoutube, "text-red-500"],
  chrome: [FaChrome, "text-yellow-400"],
  extension: [FaPuzzlePiece, "text-violet-300"],
  indexeddb: [FaDatabase, "text-slate-300"],
  container: [FaCube, "text-blue-300"],
  disk: [FaHdd, "text-slate-300"],
  worker: [FaCogs, "text-amber-300"],
  download: [FaDownload, "text-emerald-300"],
  whisper: [FaMicrophone, "text-pink-300"],
  mobile: [FaMobileAlt, "text-cyan-300"],
  server: [FaServer, "text-slate-300"],
  cloud: [FaCloud, "text-sky-300"],
  key: [FaKey, "text-yellow-300"],
  api: [FaPlug, "text-violet-300"],
  queue: [FaStream, "text-orange-300"],
  cron: [FaClock, "text-amber-300"],
  // datos / ML
  mysql: [SiMysql, "text-blue-500"],
  redis: [SiRedis, "text-red-500"],
  minio: [SiMinio, "text-pink-400"],
  qdrant: [SiQdrant, "text-red-400"],
  nginx: [SiNginx, "text-green-400"],
  rabbitmq: [SiRabbitmq, "text-orange-400"],
  kafka: [SiApachekafka, "text-white"],
  cloudflare: [SiCloudflare, "text-orange-400"],
  vercel: [SiVercel, "text-white"],
  aws: [FaAws, "text-orange-300"],
  stripe: [SiStripe, "text-violet-400"],
  sqlite: [SiSqlite, "text-sky-400"],
  ffmpeg: [SiFfmpeg, "text-green-400"],
  googledrive: [SiGoogledrive, "text-blue-400"],
  supabase: [SiSupabase, "text-emerald-400"],
  firebase: [SiFirebase, "text-amber-400"],
  jwt: [SiJsonwebtokens, "text-pink-300"],
  swagger: [SiSwagger, "text-green-400"],
  postgresql: [SiPostgresql, "text-blue-400"],
  mongodb: [SiMongodb, "text-green-400"],
  database: [FaDatabase, "text-slate-300"],
  pandas: [SiPandas, "text-indigo-300"],
  numpy: [SiNumpy, "text-sky-400"],
  scikitlearn: [SiScikitlearn, "text-orange-400"],
  robot: [FaRobot, "text-violet-400"],
  brain: [FaBrain, "text-pink-400"],
  chart: [FaChartLine, "text-cyan-400"],
  // herramientas
  docker: [FaDocker, "text-blue-400"],
  git: [FaGitAlt, "text-orange-500"],
  github: [FaGithub, "text-white"],
  linux: [FaLinux, "text-yellow-300"],
  googleoauth: [FaGoogle, "text-red-400"],
  // seguridad
  bug: [FaBug, "text-green-400"],
  shield: [FaShieldAlt, "text-red-400"],
  search: [FaSearch, "text-yellow-400"],
  network: [FaNetworkWired, "text-blue-400"],
  lock: [FaLock, "text-pink-400"],
  wireshark: [SiWireshark, "text-blue-300"],
  kali: [SiKalilinux, "text-white"],
  kalilinux: [SiKalilinux, "text-white"],
  // contacto
  email: [FaEnvelope, "text-pink-400"],
  linkedin: [FaLinkedin, "text-blue-400"],
  twitter: [FaTwitter, "text-sky-400"],
  instagram: [FaInstagram, "text-pink-400"],
  whatsapp: [FaWhatsapp, "text-green-400"],
  discord: [FaDiscord, "text-indigo-400"],
};

const normalize = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");

// Devuelve { Icon, color } o null si no hay icono para ese nombre.
export function getIcon(name) {
  if (!name) return null;
  const entry = REGISTRY[normalize(name)];
  return entry ? { Icon: entry[0], color: entry[1] } : null;
}
