import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { VscClose } from "react-icons/vsc";
import { useStore } from "../store";
import { useI18n } from "../i18n";
import { FILES, findFile } from "../files";
import { profile } from "../data/profile";

export default function Terminal() {
  const { t } = useI18n();
  const tt = t.terminal;
  const { toggleTerminal, openFile, setLang } = useStore.getState();
  const [tab, setTab] = useState("terminal");
  const [history, setHistory] = useState([]); // { input, output }
  const [input, setInput] = useState("");
  const [past, setPast] = useState([]);       // comandos anteriores (flechas ↑ ↓)
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (tab === "terminal" && window.innerWidth >= 768) inputRef.current?.focus();
  }, [tab]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history, tab]);

  // Devuelve el texto de salida, o null para limpiar la pantalla.
  const execute = (raw) => {
    const [name = "", ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ");
    switch (name.toLowerCase()) {
      case "":
        return "";
      case "help":
        return tt.help;
      case "ls":
        return FILES.map((f) => f.name).join("\n");
      case "cd":
      case "open":
      case "cat":
      case "code": {
        if (!arg) return tt.usage(name);
        if (arg === ".." || arg === "~") return "";
        const file = findFile(arg);
        if (!file) return tt.not_found(arg);
        openFile(file.id);
        return tt.opened(file.name);
      }
      case "lang":
        if (arg === "es" || arg === "en") { setLang(arg); return `lang=${arg}`; }
        return tt.lang_usage;
      case "whoami":
        return profile.handle;
      case "echo":
        return arg;
      case "sudo":
        return tt.sudo;
      case "clear":
      case "cls":
        return null;
      case "exit":
        toggleTerminal();
        return "";
      default:
        return tt.cmd_not_found(name);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const cmd = input.trim();
      const output = execute(cmd);
      if (output === null) setHistory([]);
      else setHistory((h) => [...h, { input: cmd, output }]);
      if (cmd) setPast((p) => [...p, cmd]);
      setCursor(-1);
      setInput("");
    } else if (e.key === "ArrowUp" && past.length) {
      e.preventDefault();
      const next = cursor === -1 ? past.length - 1 : Math.max(cursor - 1, 0);
      setCursor(next);
      setInput(past[next]);
    } else if (e.key === "ArrowDown" && cursor !== -1) {
      e.preventDefault();
      const next = cursor + 1;
      if (next >= past.length) { setCursor(-1); setInput(""); }
      else { setCursor(next); setInput(past[next]); }
    }
  };

  const tabs = [["problems", t.panel.problems], ["output", t.panel.output], ["terminal", t.panel.terminal]];
  const prompt = `${profile.handle}@portfolio:~$`;

  return (
    <motion.section
      initial={{ height: 0 }}
      animate={{ height: 224 }}
      exit={{ height: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="shrink-0 flex flex-col bg-vsc-sidebar border-t border-vsc-border font-mono text-xs overflow-hidden"
      aria-label="Panel"
    >
      <div className="flex items-center h-9 shrink-0 px-2 border-b border-vsc-border" role="tablist">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`px-3 h-full text-[11px] border-b ${tab === key ? "text-white border-vsc-accent" : "text-vsc-muted border-transparent hover:text-white"}`}
          >
            {label}
          </button>
        ))}
        <button onClick={toggleTerminal} aria-label={t.panel.close} className="ml-auto p-1 rounded-sm text-vsc-muted hover:bg-vsc-hover hover:text-white">
          <VscClose size={16} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-auto p-3" onClick={() => tab === "terminal" && inputRef.current?.focus()}>
        {tab === "problems" && <p className="text-vsc-muted">{t.panel.noProblems}</p>}
        {tab === "output" && t.panel.output_log.map((l) => <p key={l} className="text-vsc-muted">{l}</p>)}
        {tab === "terminal" && (
          <>
            <p>{tt.welcome}</p>
            <p className="text-vsc-muted mb-2">{tt.hint}</p>
            {history.map((h, i) => (
              <div key={i}>
                <p><span className="text-vsc-accent">{prompt}</span> {h.input}</p>
                {h.output && <p className="text-vsc-muted whitespace-pre-wrap pl-2">{h.output}</p>}
              </div>
            ))}
            <div className="flex items-center gap-2">
              <span className="text-vsc-accent shrink-0">{prompt}</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                aria-label="Terminal"
                className="flex-1 min-w-0 bg-transparent outline-hidden text-vsc-text caret-violet-400 h-6"
              />
            </div>
          </>
        )}
      </div>
    </motion.section>
  );
}
