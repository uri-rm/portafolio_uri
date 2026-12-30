import { VscVscode } from "react-icons/vsc";
import { useStore } from "../store";
import { useI18n } from "../i18n";

// Pantalla que se ve cuando cierras todas las pestañas.
export default function Welcome() {
  const { t } = useI18n();
  const w = t.welcome;
  const { openPalette, toggleTerminal, toggleSidebar } = useStore.getState();
  const rows = [
    [w.openFile, "Ctrl+P", () => openPalette("files")],
    [w.commands, "F1", () => openPalette("commands")],
    [w.terminal, "Ctrl+`", toggleTerminal],
    [w.explorer, "Ctrl+B", toggleSidebar],
  ];
  return (
    <div className="h-full flex flex-col items-center justify-center gap-6 p-6 text-center">
      <VscVscode size={96} className="text-vsc-border" aria-hidden="true" />
      <div>
        <h1 className="text-2xl text-white">{w.title}</h1>
        <p className="text-sm text-vsc-muted mt-1">{w.subtitle}</p>
      </div>
      <ul className="flex flex-col gap-2 text-sm">
        {rows.map(([label, key, run]) => (
          <li key={key}>
            <button onClick={run} className="flex items-center gap-4 hover:text-white text-vsc-muted">
              <span className="w-44 text-right">{label}</span>
              <kbd>{key}</kbd>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
