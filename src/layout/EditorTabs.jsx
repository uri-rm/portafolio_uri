import { VscClose } from "react-icons/vsc";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "../store";
import { FILE_MAP } from "../files";
import FileIcon from "../ui/FileIcon";

export default function EditorTabs() {
  const openTabs = useStore((s) => s.openTabs);
  const activeTab = useStore((s) => s.activeTab);
  const { openFile, closeTab } = useStore.getState();

  return (
    <div role="tablist" className="flex h-9 shrink-0 overflow-x-auto no-scrollbar bg-vsc-tabs">
      <AnimatePresence initial={false}>
        {openTabs.map((id) => {
          const file = FILE_MAP[id];
          const active = id === activeTab;
          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onAuxClick={(e) => e.button === 1 && closeTab(id)}
              className={`group relative flex items-center shrink-0 border-r border-vsc-border text-[13px] overflow-hidden ${
                active
                  ? "bg-vsc-editor text-white"
                  : "bg-vsc-sidebar text-vsc-muted hover:bg-vsc-hover"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute top-0 inset-x-0 h-0.5 bg-vsc-accent"
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <button role="tab" aria-selected={active} onClick={() => openFile(id)} className="flex items-center gap-2 pl-3 pr-1 h-full">
                <FileIcon ext={file.ext} /> {file.name}
              </button>
              <button
                onClick={() => closeTab(id)}
                aria-label={`Close ${file.name}`}
                className={`mx-1 p-0.5 rounded-sm hover:bg-vsc-selected ${active ? "" : "opacity-0 group-hover:opacity-100 focus:opacity-100"}`}
              >
                <VscClose size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
