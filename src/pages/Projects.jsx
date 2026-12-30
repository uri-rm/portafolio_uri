import { Page, PageTitle, Section } from "../ui/Page";
import ProjectCard from "../ui/ProjectCard";
import { useI18n } from "../i18n";
import { projects } from "../data/projects";

export default function Projects() {
  const { t } = useI18n();
  const p = t.pages.projects;
  return (
    <Page>
      <PageTitle>{p.title}</PageTitle>
      <Section description={p.description}>
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>
    </Page>
  );
}
