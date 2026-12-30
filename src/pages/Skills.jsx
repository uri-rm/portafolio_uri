import * as Flags from "country-flag-icons/react/3x2";
import { Page, PageTitle, Section } from "../ui/Page";
import { useI18n, pick } from "../i18n";
import { getIcon } from "../lib/icons";
import { Stagger, Item } from "../ui/motion";
import CertificateCard from "../ui/CertificateCard";
import { technologies, ai, languages, security } from "../data/skills";
import { certificates } from "../data/certificates";

function IconGrid({ items, lang }) {
  return (
    <Stagger as="ul" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
      {items.map((item) => {
        const label = pick(item.label, lang);
        const ic = getIcon(item.icon || pick(item.label, "en"));
        return (
          <Item as="li" key={label} className="group flex flex-col items-center gap-2">
            {ic ? (
              <ic.Icon className={`text-4xl ${ic.color} transition-transform group-hover:scale-110`} aria-hidden="true" />
            ) : (
              <span className="text-4xl font-bold text-vsc-muted" aria-hidden="true">{label.slice(0, 2)}</span>
            )}
            <span className="text-xs text-vsc-muted group-hover:text-white text-center">{label}</span>
          </Item>
        );
      })}
    </Stagger>
  );
}

export default function Skills() {
  const { lang, t, tr } = useI18n();
  const s = t.pages.skills;
  return (
    <Page>
      <PageTitle>{s.title}</PageTitle>

      <Section title={s.build_title} description={s.build_desc}>
        <IconGrid items={technologies} lang={lang} />
      </Section>

      <Section title={s.ai_title} description={s.ai_desc}>
        <IconGrid items={ai} lang={lang} />
      </Section>

      <Section title={s.speak_title} description={s.speak_desc}>
        <div className="flex flex-col gap-5">
          {languages.map((l) => {
            const Flag = Flags[l.flag];
            return (
              <div key={l.flag}>
                <div className="flex items-center gap-2 mb-1">
                  {Flag && <Flag className="w-6 h-4 rounded-xs" aria-hidden="true" />}
                  <span className="text-sm font-medium text-white">{tr(l.label)}</span>
                  <span className="ml-auto text-xs text-vsc-muted">{tr(l.level)}</span>
                </div>
                <div
                  className="w-full h-1.5 rounded-full bg-vsc-border"
                  role="progressbar"
                  aria-valuenow={l.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={tr(l.label)}
                >
                  <div className={`${l.bar} h-1.5 rounded-full`} style={{ width: `${l.percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title={s.secure_title} description={s.secure_desc}>
        <IconGrid items={security} lang={lang} />
      </Section>

      <Section title={s.certs_title} description={s.certs_desc}>
        <Stagger as="div" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...certificates]
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((certificate) => (
              <Item key={certificate.id}>
                <CertificateCard certificate={certificate} />
              </Item>
            ))}
        </Stagger>
      </Section>
    </Page>
  );
}
