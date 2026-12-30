import { profile } from "../data/profile";
import { pick } from "../i18n";

export function downloadCv(lang) {
  const a = document.createElement("a");
  a.href = pick(profile.cv, lang);
  a.download = "";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function openExternal(url) {
  if (url) window.open(url, "_blank", "noopener,noreferrer");
}
