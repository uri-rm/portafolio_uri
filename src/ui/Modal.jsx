import { useEffect } from "react";
import { createPortal } from "react-dom";
import { VscClose } from "react-icons/vsc";
import { motion } from "motion/react";

export default function Modal({ title, closeLabel = "Close", onClose, wide, size = "md", children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const width = size === "xl" ? "max-w-6xl" : size === "wide" || wide ? "max-w-4xl" : "max-w-xl";
  const layout = size === "xl" ? "h-[calc(100dvh-2rem)] max-h-[calc(100dvh-2rem)] flex flex-col overflow-hidden" : "";

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`w-full ${width} ${layout} bg-vsc-sidebar border border-vsc-border shadow-2xl`}
      >
        <div className="flex shrink-0 items-center justify-between px-4 h-10 border-b border-vsc-border">
          <h2 className="text-sm text-white truncate">{title}</h2>
          <button
            onClick={onClose}
            aria-label={closeLabel}
            className="p-1 rounded-sm text-vsc-muted hover:bg-vsc-hover hover:text-white"
          >
            <VscClose size={18} />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>,
    document.body
  );
}
