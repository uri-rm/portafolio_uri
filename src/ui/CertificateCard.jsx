import { VscLinkExternal, VscVerifiedFilled } from "react-icons/vsc";
import { useI18n } from "../i18n";

function parseCertificateDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day || 1);
}

export default function CertificateCard({ certificate }) {
  const { lang, t, tr } = useI18n();
  const title = tr(certificate.title);
  const date = parseCertificateDate(certificate.date).toLocaleDateString(
    lang === "es" ? "es-MX" : "en-US",
    { year: "numeric", month: "short" }
  );
  const hours = certificate.hours == null ? "" : ` · ${certificate.hours} h`;
  const s = t.pages.skills;
  const BASE = "inline-flex items-center gap-2 px-3 h-8 text-xs rounded-sm border transition-colors";

  return (
    <article className="border border-vsc-border bg-vsc-sidebar rounded-md overflow-hidden">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <VscVerifiedFilled className="mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" />
          <h3 className="text-base font-semibold text-vsc-cyan">{title}</h3>
        </div>
        <p className="mt-2 text-xs text-vsc-muted">
          {certificate.issuer} · {date}{hours}
        </p>
      </div>
      <footer className="flex px-4 py-3 border-t border-vsc-border">
        {certificate.file ? (
          <a
            href={certificate.file}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.certs_view}: ${title}`}
            className={`${BASE} border-vsc-accent bg-vsc-accent text-black hover:brightness-110`}
          >
            <VscLinkExternal /> {s.certs_view}
          </a>
        ) : (
          <button
            disabled
            title={s.certs_pending}
            className={`${BASE} border-vsc-border text-vsc-muted cursor-not-allowed opacity-70`}
          >
            {s.certs_pending}
          </button>
        )}
      </footer>
    </article>
  );
}
