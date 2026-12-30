import { Page, PageTitle, Section } from "../ui/Page";
import CodeBlock from "../ui/CodeBlock";
import { useI18n } from "../i18n";
import { profile } from "../data/profile";
import coding from "../media/img/coding.gif";

export default function About() {
  const { t, tr } = useI18n();
  const p = t.pages.about;
  return (
    <Page>
      <PageTitle>{p.title}</PageTitle>
      <CodeBlock
        data={{
          name: profile.name,
          role: tr(profile.role),
          focus: profile.focus.map(tr),
          status: tr(profile.status),
        }}
      />
      <Section>
        <p className="text-sm leading-relaxed max-w-prose">{tr(profile.about.intro)}</p>
      </Section>
      <Section title={p.looking_title} description={tr(profile.about.looking)} />
      <img src={coding} alt={p.gifAlt} className="max-w-xs w-full rounded-sm" />
    </Page>
  );
}
