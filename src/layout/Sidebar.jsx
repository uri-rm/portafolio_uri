import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { VscChevronDown, VscChevronRight, VscEllipsis } from "react-icons/vsc";
import { useStore } from "../store";
import { useI18n } from "../i18n";
import { FILES } from "../files";
import { downloadCv } from "../lib/actions";
import FileIcon from "../ui/FileIcon";

const ROW = "w-full flex items-center gap-1.5 h-[22px] text-[13px] text-left";

export default function Sidebar() {
  const { lang, t } = useI18n();
  const open = useStore((s) => s.sidebarOpen);
  const activeTab = useStore((s) => s.activeTab);
  const { openFile, toggleSidebar } = useStore.getState();
  const [rootOpen, setRootOpen] = useState(true);
  const [srcOpen, setSrcOpen] = useState(true);

  const Chevron = ({ isOpen }) => (isOpen ? <VscChevronDown size={16} /> : <VscChevronRight size={16} />);

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden absolute inset-0 left-12 z-30 bg-black/50"
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}
      {open && (
        <motion.aside
          key="aside"
          initial={{ width: 0 }}
          animate={{ width: 256 }}
          exit={{ width: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 bg-vsc-sidebar border-r border-vsc-border flex flex-col overflow-hidden max-md:absolute max-md:left-12 max-md:inset-y-0 max-md:z-40"
        >
          <div className="w-64 h-full flex flex-col">
            <div className="h-9 px-5 flex items-center justify-between text-[11px] tracking-wide text-vsc-muted">
              {t.explorer.title}
              <VscEllipsis aria-hidden="true" />
            </div>

            <div className="overflow-auto">
              <button onClick={() => setRootOpen((o) => !o)} className={`${ROW} px-1 font-bold text-[11px] hover:bg-vsc-hover`} aria-expanded={rootOpen}>
                <Chevron isOpen={rootOpen} /> PORTFOLIO
              </button>

              <AnimatePresence initial={false}>
                {rootOpen && (
                  <motion.div
                    key="root"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <button onClick={() => setSrcOpen((o) => !o)} className={`${ROW} pl-3 hover:bg-vsc-hover`} aria-expanded={srcOpen}>
                      <Chevron isOpen={srcOpen} /> src
                    </button>

                    <AnimatePresence initial={false}>
                      {srcOpen && (
                        <motion.div
                          key="src"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          {FILES.map((f) => (
                            <button
                              key={f.id}
                              onClick={() => openFile(f.id)}
                              className={`${ROW} pl-9 ${activeTab === f.id ? "bg-vsc-selected text-white" : "hover:bg-vsc-hover"}`}
                            >
                              <FileIcon ext={f.ext} /> {f.name}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button onClick={() => downloadCv(lang)} className={`${ROW} pl-6 hover:bg-vsc-hover`}>
                      <FileIcon ext="pdf" /> cv.pdf
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
