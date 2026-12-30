import { VscSourceControl, VscError, VscWarning, VscBell } from "react-icons/vsc";
import * as Flags from "country-flag-icons/react/3x2";
import { useStore } from "../store";
import { useI18n } from "../i18n";
import { FILE_MAP } from "../files";
import { profile } from "../data/profile";
import { openExternal } from "../lib/actions";

export default function StatusBar() {
  const { lang, t } = useI18n();
  const activeTab = useStore((s) => s.activeTab);
  const setLang = useStore((s) => s.setLang);
  const file = FILE_MAP[activeTab];
  const Flag = lang === "es" ? Flags.MX : Flags.US;
  const item = "flex items-center gap-1 px-2 h-full hover:bg-white/15";

  return (
    <footer className="h-6 shrink-0 flex items-center justify-between bg-vsc-status text-white text-xs select-none">
      <div className="flex h-full items-center">
        <button className={item} onClick={() => openExternal(profile.repo)} title={profile.repo}>
          <VscSourceControl aria-hidden="true" /> main
        </button>
        <span className={item}><VscError aria-hidden="true" /> 0 <VscWarning aria-hidden="true" /> 0</span>
      </div>
      <div className="flex h-full items-center">
        <span className={`${item} hidden sm:flex`}>Ln 1, Col 1</span>
        <span className={`${item} hidden md:flex`}>Spaces: 2</span>
        <span className={`${item} hidden md:flex`}>UTF-8</span>
        <span className={`${item} hidden sm:flex`}>{file ? t.status.mode[file.ext] : t.status.noFile}</span>
        <button className={item} title={t.status.lang} onClick={() => setLang(lang === "es" ? "en" : "es")}>
          <Flag className="w-4 h-3 rounded-xs" aria-hidden="true" /> {lang.toUpperCase()}
        </button>
        <span className={item} aria-hidden="true"><VscBell /></span>
      </div>
    </footer>
  );
}
