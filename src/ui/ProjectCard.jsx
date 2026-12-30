import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { VscJson, VscLinkExternal, VscPlay, VscTypeHierarchy } from "react-icons/vsc";
import { FaGithub } from "react-icons/fa";
import { useI18n } from "../i18n";
import { getIcon } from "../lib/icons";
import { settings } from "../data/settings";
import Modal from "./Modal";
import VideoPlayer from "./VideoPlayer";
import DiagramViewer from "./DiagramViewer";
import ArchitectureDiagram from "./ArchitectureDiagram";

const BASE = "inline-flex items-center gap-2 px-3 h-8 text-xs rounded-sm border transition-colors";
const STYLES = {
  primary: "border-vsc-accent bg-vsc-accent text-black hover:brightness-110",
  ghost: "border-vsc-border text-vsc-text hover:bg-vsc-hover",
  off: "border-vsc-border text-vsc-muted cursor-not-allowed opacity-70",
};

// Botón de la tarjeta: enlace si hay URL; si no, deshabilitado (o se oculta).
function Action({ icon: Icon, label, missingLabel, href, onClick, enabled, kind = "ghost" }) {
  if (!enabled) {
    if (settings.hideEmptyProjectButtons) return null;
    return (
      <button disabled title={missingLabel} className={`${BASE} ${STYLES.off}`}>
        <Icon /> {missingLabel}
      </button>
    );
  }
  const cls = `${BASE} ${STYLES[kind]}`;
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      <Icon /> {label}
    </a>
  ) : (
    <button onClick={onClick} className={cls}>
      <Icon /> {label}
    </button>
  );
}

export default function ProjectCard({ project }) {
  const { lang, t, tr } = useI18n();
  const p = t.pages.projects;
  const [videoOpen, setVideoOpen] = useState(false);
  const [diagramOpen, setDiagramOpen] = useState(false);
  const { id, title, description, tech = [], github, live, video, diagram, diagramAlt, architecture, image } = project;
  const diagramSrc = tr(diagram);
  const hasDiagram = typeof diagram === "string"
    ? Boolean(diagram)
    : Boolean(diagram?.[lang] && diagramSrc);
  const hasArchitecture = Boolean(architecture?.nodes?.length);
  const canViewArchitecture = hasArchitecture || hasDiagram;
  const diagramDescription = diagramAlt
    ? tr(diagramAlt)
    : `${p.diagramTitle}: ${tr(title)}`;

  return (
    <article className="border border-vsc-border bg-vsc-sidebar rounded-md overflow-hidden">
      <header className="flex items-center gap-2 px-4 h-9 border-b border-vsc-border bg-vsc-tabs font-mono text-xs text-vsc-muted">
        <VscJson className="text-yellow-300" /> {id}.json
      </header>

      {image && <img src={image} alt="" loading="lazy" className="w-full h-48 object-cover" />}

      <div className="p-4">
        <h3 className="text-lg font-semibold text-vsc-cyan">{tr(title)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-vsc-text max-w-prose">{tr(description)}</p>

        {tech.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tech.map((name) => {
              const ic = getIcon(name);
              return (
                <li
                  key={name}
                  className="flex items-center gap-1.5 text-xs px-2 py-1 border border-vsc-border rounded-sm bg-vsc-editor"
                >
                  {ic && <ic.Icon className={ic.color} aria-hidden="true" />}
                  {name}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <footer className="flex flex-wrap gap-2 px-4 py-3 border-t border-vsc-border">
        <Action kind="primary" icon={VscLinkExternal} href={live} enabled={!!live} label={p.deploy} missingLabel={p.deployMissing} />
        <Action icon={VscPlay} onClick={() => setVideoOpen(true)} enabled={!!video} label={p.video} missingLabel={p.videoMissing} />
        <Action icon={VscTypeHierarchy} onClick={() => setDiagramOpen(true)} enabled={canViewArchitecture} label={p.diagram} missingLabel={p.diagramMissing} />
        {github && <Action icon={FaGithub} href={github} enabled label={p.code} />}
      </footer>

      <AnimatePresence>
        {videoOpen && (
          <Modal key="video-modal" wide title={`${p.videoTitle} · ${tr(title)}`} closeLabel={p.close} onClose={() => setVideoOpen(false)}>
            <VideoPlayer url={video} title={tr(title)} />
          </Modal>
        )}
        {diagramOpen && (
          <Modal key="diagram-modal" size={hasArchitecture ? "xl" : "wide"} title={`${p.diagramTitle} · ${tr(title)}`} closeLabel={p.close} onClose={() => setDiagramOpen(false)}>
            {hasArchitecture
              ? <ArchitectureDiagram architecture={architecture} projectTitle={tr(title)} />
              : <DiagramViewer src={diagramSrc} alt={diagramDescription} labels={p} />}
          </Modal>
        )}
      </AnimatePresence>
    </article>
  );
}
