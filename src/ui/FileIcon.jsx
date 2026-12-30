import { VscMarkdown, VscJson, VscFilePdf, VscFile } from "react-icons/vsc";
import { SiTypescript } from "react-icons/si";

const ICONS = {
  md: [VscMarkdown, "text-sky-400"],
  json: [VscJson, "text-yellow-300"],
  ts: [SiTypescript, "text-blue-400"],
  pdf: [VscFilePdf, "text-red-400"],
};

export default function FileIcon({ ext, size = 16 }) {
  const [Icon, color] = ICONS[ext] || [VscFile, "text-vsc-muted"];
  return <Icon size={size} className={`${color} shrink-0`} aria-hidden="true" />;
}
