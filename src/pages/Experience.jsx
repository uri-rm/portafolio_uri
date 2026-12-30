import { VscBriefcase, VscMortarBoard, VscCloudDownload } from "react-icons/vsc";
import { Page, PageTitle, Section } from "../ui/Page";
import { useI18n } from "../i18n";
import { profile } from "../data/profile";
import { work, education } from "../data/experience";

function Timeline({ items, icon: Icon, tone, tr }) {
  return (
    <ol className="flex flex-col">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span className={`w-8 h-8 shrink-0 flex items-center justify-center border rounded-sm bg-vsc-sidebar ${tone}`}>
              <Icon aria-hidden="true" />
            </span>
            {i < items.length - 1 && <span className="w-px flex-1 bg-vsc-border my-1" />}
          </div>
          <div className="pb-6">
            <p className="font-mono text-xs text-vsc-pink">{tr(item.period)}</p>
            <h3 className="text-vsc-cyan font-semibold text-sm">{tr(item.title)}</h3>
            <p className="text-xs text-vsc-muted mb-1">{tr(item.place)}</p>
            <p className="text-sm leading-relaxed text-vsc-text max-w-prose">{tr(item.description)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  const { lang, t, tr } = useI18n();
  const e = t.pages.experience;
  return (
    <Page>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-8 border-b border-vsc-border">
        <h1 className="text-3xl font-bold text-white">{e.title}</h1>
        <a
          href={profile.cv[lang]}
          download
          className="inline-flex items-center gap-2 px-3 h-8 text-xs rounded-sm border border-vsc-accent bg-vsc-accent text-black hover:brightness-110"
        >
          <VscCloudDownload /> {e.download_cv}
        </a>
      </div>

      <Section title={e.work_title} description={e.work_desc}>
        {work.length > 0 ? (
          <Timeline items={work} icon={VscBriefcase} tone="border-pink-500/50 text-pink-400" tr={tr} />
        ) : (
          <p className="text-sm text-vsc-muted max-w-prose">{e.work_empty}</p>
        )}
      </Section>

      <Section title={e.education_title} description={e.education_desc}>
        <Timeline items={education} icon={VscMortarBoard} tone="border-blue-500/50 text-blue-400" tr={tr} />
      </Section>
    </Page>
  );
}
