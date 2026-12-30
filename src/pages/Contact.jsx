import { Page, PageTitle, Section } from "../ui/Page";
import { useI18n } from "../i18n";
import { getIcon } from "../lib/icons";
import { profile } from "../data/profile";

export default function Contact() {
  const { t } = useI18n();
  const c = t.pages.contact;
  return (
    <Page>
      <PageTitle>{c.title}</PageTitle>
      <Section title={c.subtitle} description={c.description}>
        <ul className="flex flex-col gap-3">
          {profile.contacts.map(({ icon, label, value, href }) => {
            const ic = getIcon(icon);
            const external = !href.startsWith("mailto:");
            return (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 px-5 py-4 border border-vsc-border bg-vsc-sidebar rounded-md hover:border-vsc-accent transition-colors"
                >
                  {ic && <ic.Icon className={`text-2xl ${ic.color}`} aria-hidden="true" />}
                  <span>
                    <span className="block text-xs text-vsc-muted">{label}</span>
                    <span className="block text-sm text-vsc-text group-hover:text-white">{value}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>
    </Page>
  );
}
