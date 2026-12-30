import { VscChevronRight } from "react-icons/vsc";
import { useStore } from "../store";
import { FILE_MAP } from "../files";
import FileIcon from "../ui/FileIcon";

export default function Breadcrumbs() {
  const activeTab = useStore((s) => s.activeTab);
  const file = FILE_MAP[activeTab];
  if (!file) return null;
  return (
    <div className="h-6 shrink-0 flex items-center gap-1 px-4 text-xs text-vsc-muted bg-vsc-editor" aria-label="Breadcrumbs">
      portfolio <VscChevronRight aria-hidden="true" /> src <VscChevronRight aria-hidden="true" />
      <FileIcon ext={file.ext} size={14} /> <span className="text-vsc-text">{file.name}</span>
    </div>
  );
}
