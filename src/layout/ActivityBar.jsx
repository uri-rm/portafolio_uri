import { VscFiles, VscSearch, VscSourceControl, VscExtensions, VscAccount, VscSettingsGear } from "react-icons/vsc";
import { useStore } from "../store";
import { useI18n } from "../i18n";
import { profile } from "../data/profile";
import { openExternal } from "../lib/actions";

export default function ActivityBar() {
  const { t } = useI18n();
  const a = t.activity;
  const sidebarOpen = useStore((s) => s.sidebarOpen);
  const activeTab = useStore((s) => s.activeTab);
  const { toggleSidebar, openPalette, openFile } = useStore.getState();

  const top = [
    { label: a.explorer, Icon: VscFiles, active: sidebarOpen, run: toggleSidebar },
    { label: a.search, Icon: VscSearch, run: () => openPalette("files") },
    { label: a.git, Icon: VscSourceControl, run: () => openExternal(profile.github) },
    { label: a.skills, Icon: VscExtensions, active: activeTab === "skills", run: () => openFile("skills") },
  ];
  const bottom = [
    { label: a.account, Icon: VscAccount, active: activeTab === "contact", run: () => openFile("contact") },
    { label: a.settings, Icon: VscSettingsGear, run: () => openPalette("commands") },
  ];

  const Btn = ({ label, Icon, active, run }) => (
    <button
      onClick={run}
      title={label}
      aria-label={label}
      className={`relative w-12 h-12 flex items-center justify-center hover:text-white ${active ? "text-white" : "text-vsc-muted"}`}
    >
      {active && <span className="absolute left-0 inset-y-2 w-0.5 bg-vsc-accent" />}
      <Icon size={24} aria-hidden="true" />
    </button>
  );

  return (
    <nav className="w-12 shrink-0 flex flex-col justify-between bg-vsc-activity border-r border-vsc-border z-50" aria-label="Activity bar">
      <div>{top.map((b) => <Btn key={b.label} {...b} />)}</div>
      <div>{bottom.map((b) => <Btn key={b.label} {...b} />)}</div>
    </nav>
  );
}
