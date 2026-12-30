import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { VscScreenFull, VscZoomIn, VscZoomOut } from "react-icons/vsc";
import { useI18n } from "../i18n";
import { getIcon } from "../lib/icons";

const NODE_WIDTH = 168;
const NODE_HEIGHT = 88;
const HORIZONTAL_GAP = 96;
const VERTICAL_GAP = 64;
const MARGIN = 48;
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.25;
const warned = new Set();

function warnOnce(key, message) {
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(message);
}

function hasDetails(item) {
  return Boolean(item?.desc || item?.why || item?.alternative || item?.tradeoff);
}

function getNodeIcon(iconName) {
  return getIcon(iconName) ?? getIcon("server");
}

function cubicPoint(t, p0, p1, p2, p3) {
  const mt = 1 - t;
  return {
    x: mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x,
    y: mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y,
  };
}

function getEdgeLayout(edge, index, positions) {
  const source = positions.get(edge.from);
  const target = positions.get(edge.to);
  if (!source || !target) return null;
  const dx = target.centerX - source.centerX;
  const dy = target.centerY - source.centerY;
  let start, end, controlOne, controlTwo;
  if (Math.abs(dx) >= Math.abs(dy)) {
    const direction = dx < 0 ? -1 : 1;
    start = { x: source.centerX + direction * NODE_WIDTH / 2, y: source.centerY };
    end = { x: target.centerX - direction * NODE_WIDTH / 2, y: target.centerY };
    const offset = Math.max(40, Math.abs(dx) / 2);
    controlOne = { x: start.x + direction * offset, y: start.y };
    controlTwo = { x: end.x - direction * offset, y: end.y };
  } else {
    const direction = dy < 0 ? -1 : 1;
    start = { x: source.centerX, y: source.centerY + direction * NODE_HEIGHT / 2 };
    end = { x: target.centerX, y: target.centerY - direction * NODE_HEIGHT / 2 };
    const offset = Math.max(40, Math.abs(dy) / 2);
    controlOne = { x: start.x, y: start.y + direction * offset };
    controlTwo = { x: end.x, y: end.y - direction * offset };
  }
  const midpoint = cubicPoint(0.5, start, controlOne, controlTwo, end);
  return {
    edge,
    edgeId: edge.id ?? `${edge.from}>${edge.to}`,
    index,
    start,
    controlOne,
    controlTwo,
    end,
    midpoint,
    path: `M ${start.x} ${start.y} C ${controlOne.x} ${controlOne.y}, ${controlTwo.x} ${controlTwo.y}, ${end.x} ${end.y}`,
  };
}

function validateArchitecture(architecture, projectId) {
  if (!import.meta.env.DEV) return;
  const nodes = architecture?.nodes ?? [];
  const edges = architecture?.edges ?? [];
  const groups = architecture?.groups ?? [];
  const flows = architecture?.flows ?? [];
  const nodeIds = new Set();
  const positions = new Map();

  for (const node of nodes) {
    if (!node.id) continue;
    if (nodeIds.has(node.id)) {
      warnOnce(`dup-node:${projectId}:${node.id}`, `Arquitectura "${projectId}": hay dos nodos con el id "${node.id}".`);
    }
    nodeIds.add(node.id);
    const position = Array.isArray(node.at) ? `${node.at[0]},${node.at[1]}` : "";
    if (positions.has(position)) {
      warnOnce(`dup-at:${projectId}:${position}`, `Arquitectura "${projectId}": varios nodos comparten at [${position}].`);
    }
    positions.set(position, node.id);
    if (!getIcon(node.icon)) {
      warnOnce(`unknown-icon:${projectId}:${node.icon}`, `Arquitectura "${projectId}": icono desconocido "${node.icon}" en el nodo "${node.id}". Se usa "server".`);
    }
  }

  const edgeIds = new Set();
  const edgeLayouts = [];
  const positionsMap = new Map(nodes.map((node) => {
    const [column, row] = node.at;
    return [node.id, {
      x: MARGIN + column * (NODE_WIDTH + HORIZONTAL_GAP),
      y: MARGIN + row * (NODE_HEIGHT + VERTICAL_GAP),
      centerX: MARGIN + column * (NODE_WIDTH + HORIZONTAL_GAP) + NODE_WIDTH / 2,
      centerY: MARGIN + row * (NODE_HEIGHT + VERTICAL_GAP) + NODE_HEIGHT / 2,
    }];
  }));

  edges.forEach((edge, index) => {
    const edgeId = edge.id ?? `${edge.from}>${edge.to}`;
    if (edgeIds.has(edgeId)) {
      warnOnce(`dup-edge:${projectId}:${edgeId}`, `Arquitectura "${projectId}": hay dos aristas con el id "${edgeId}".`);
    }
    edgeIds.add(edgeId);
    if (!nodeIds.has(edge.from)) warnOnce(`edge-from:${projectId}:${edgeId}`, `Arquitectura "${projectId}": la arista "${edgeId}" apunta desde un nodo inexistente "${edge.from}".`);
    if (!nodeIds.has(edge.to)) warnOnce(`edge-to:${projectId}:${edgeId}`, `Arquitectura "${projectId}": la arista "${edgeId}" apunta a un nodo inexistente "${edge.to}".`);
    const layout = getEdgeLayout(edge, index, positionsMap);
    if (layout) edgeLayouts.push(layout);
  });

  for (const group of groups ?? []) {
    for (const memberId of group.members ?? []) {
      if (!nodeIds.has(memberId)) warnOnce(`group-member:${projectId}:${group.id}:${memberId}`, `Arquitectura "${projectId}": el grupo "${group.id}" contiene el miembro inexistente "${memberId}".`);
    }
  }

  for (const flow of flows ?? []) {
    for (const step of flow.steps ?? []) {
      if (!edgeIds.has(step.edge)) warnOnce(`flow-edge:${projectId}:${flow.id}:${step.edge}`, `Arquitectura "${projectId}": el flujo "${flow.id}" apunta a la arista inexistente "${step.edge}".`);
    }
  }

  for (const group of groups ?? []) {
    const memberIds = new Set(group.members ?? []);
    const members = nodes.filter((node) => memberIds.has(node.id));
    if (!members.length) continue;
    const minCol = Math.min(...members.map((node) => node.at[0]));
    const maxCol = Math.max(...members.map((node) => node.at[0]));
    const minRow = Math.min(...members.map((node) => node.at[1]));
    const maxRow = Math.max(...members.map((node) => node.at[1]));
    for (const node of nodes) {
      if (memberIds.has(node.id)) continue;
      if (node.at[0] >= minCol && node.at[0] <= maxCol && node.at[1] >= minRow && node.at[1] <= maxRow) {
        warnOnce(`group-external:${projectId}:${group.id}:${node.id}`, `Arquitectura "${projectId}": el grupo "${group.id}" encierra al nodo ajeno "${node.id}".`);
      }
    }
  }

  for (const layout of edgeLayouts) {
    const { edge, edgeId } = layout;
    for (const node of nodes) {
      if (node.id === edge.from || node.id === edge.to) continue;
      const [column, row] = node.at;
      const x = MARGIN + column * (NODE_WIDTH + HORIZONTAL_GAP);
      const y = MARGIN + row * (NODE_HEIGHT + VERTICAL_GAP);
      for (let i = 1; i < 24; i++) {
        const point = cubicPoint(i / 24, layout.start, layout.controlOne, layout.controlTwo, layout.end);
        if (point.x >= x - 4 && point.x <= x + NODE_WIDTH + 4 && point.y >= y - 4 && point.y <= y + NODE_HEIGHT + 4) {
          warnOnce(`edge-crosses:${projectId}:${edgeId}:${node.id}`, `Arquitectura "${projectId}": la arista "${edgeId}" atraviesa el nodo "${node.id}".`);
          break;
        }
      }
    }
  }
}

export default function ArchitectureDiagram({ architecture, projectTitle }) {
  const { t, tr } = useI18n();
  const labels = t.pages.projects;
  const nodes = architecture?.nodes ?? [];
  const edges = architecture?.edges ?? [];
  const groups = architecture?.groups ?? [];
  const flows = architecture?.flows ?? [];
  const projectId = projectTitle;
  const prefersReducedMotion = useReducedMotion();
  const markerPrefix = useId().replace(/:/g, "");
  const scrollRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [selected, setSelected] = useState(null);
  const [activeFlow, setActiveFlow] = useState(null);

  useEffect(() => {
    validateArchitecture(architecture, projectId);
  }, [architecture, projectId]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return undefined;
    const observer = new ResizeObserver(([entry]) => setContainerWidth(entry.contentRect.width));
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const layout = useMemo(() => {
    const positions = new Map();
    let maxColumn = 0;
    let maxRow = 0;
    for (const node of nodes) {
      const [column, row] = node.at;
      const x = MARGIN + column * (NODE_WIDTH + HORIZONTAL_GAP);
      const y = MARGIN + row * (NODE_HEIGHT + VERTICAL_GAP);
      positions.set(node.id, { x, y, centerX: x + NODE_WIDTH / 2, centerY: y + NODE_HEIGHT / 2 });
      maxColumn = Math.max(maxColumn, column);
      maxRow = Math.max(maxRow, row);
    }
    return {
      positions,
      width: MARGIN * 2 + NODE_WIDTH + maxColumn * (NODE_WIDTH + HORIZONTAL_GAP),
      height: MARGIN * 2 + NODE_HEIGHT + maxRow * (NODE_HEIGHT + VERTICAL_GAP),
    };
  }, [nodes]);

  const edgeLayouts = useMemo(
    () => edges.map((edge, index) => getEdgeLayout(edge, index, layout.positions)).filter(Boolean),
    [edges, layout.positions]
  );
  const nodesById = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
  const edgesById = useMemo(() => new Map(edgeLayouts.map((layout) => [layout.edgeId, layout])), [edgeLayouts]);
  const fitScale = containerWidth ? Math.min(1, Math.max(0.55, containerWidth / layout.width)) : 1;
  const scale = fitScale * zoom;
  const selectedNode = selected?.type === "node" ? nodesById.get(selected.id) : null;
  const selectedEdge = selected?.type === "edge" ? edgesById.get(selected.id) : null;
  const selectedGroup = selected?.type === "group" ? groups.find((group) => group.id === selected.id) : null;
  const selectedItem = selectedNode ?? selectedEdge?.edge ?? selectedGroup;
  const selectedEdgeContent = selectedEdge?.edge;
  const selectedEdgeFrom = selectedEdgeContent ? nodesById.get(selectedEdgeContent.from) : null;
  const selectedEdgeTo = selectedEdgeContent ? nodesById.get(selectedEdgeContent.to) : null;
  const activeFlowData = flows.find((flow) => flow.id === activeFlow);
  const title = selectedNode
    ? tr(selectedNode.label)
    : selectedGroup
      ? tr(selectedGroup.label)
      : selectedEdgeContent
        ? `${tr(selectedEdgeFrom?.label)} → ${tr(selectedEdgeTo?.label)}${selectedEdgeContent.label ? `: ${tr(selectedEdgeContent.label)}` : ""}`
        : "";
  const details = selectedItem
    ? [
        { key: "desc", label: labels.what, value: tr(selectedItem.desc) },
        { key: "why", label: labels.why, value: tr(selectedItem.why) },
        { key: "alternative", label: labels.alternative, value: tr(selectedItem.alternative) },
        { key: "tradeoff", label: labels.tradeoff, value: tr(selectedItem.tradeoff) },
      ].filter((item) => item.value)
    : [];

  const flowEdgeInfo = useMemo(() => {
    const map = new Map();
    if (!activeFlowData) return map;
    activeFlowData.steps.forEach((step, index) => {
      const numbers = map.get(step.edge) ?? [];
      numbers.push(index + 1);
      map.set(step.edge, numbers);
    });
    return map;
  }, [activeFlowData]);

  const sortedNodes = [...nodes].sort((a, b) => a.at[1] - b.at[1] || a.at[0] - b.at[0]);
  const toggleSelection = (next) => setSelected((current) => current?.type === next.type && current.id === next.id ? null : next);

  return (
    <div role="group" aria-label={`${labels.diagramTitle}: ${projectTitle}`} className="grid h-full min-h-0 min-w-0 flex-1 grid-rows-[minmax(0,1fr)_minmax(7rem,25dvh)] gap-3 overflow-hidden p-3 md:grid-cols-[minmax(0,1fr)_18rem] md:grid-rows-1">
      <section className="flex min-h-0 min-w-0 flex-col">
        {flows.length > 0 && (
          <div role="group" aria-label={labels.flowsLabel} className="flex shrink-0 flex-wrap items-center gap-2 border-b border-vsc-border pb-2">
            <button type="button" aria-pressed={!activeFlow} onClick={() => { setActiveFlow(null); setSelected(null); }} className={`rounded-full border px-2 py-1 text-xs ${!activeFlow ? "border-vsc-accent bg-vsc-selected text-white" : "border-vsc-border text-vsc-muted"}`}>
              {labels.flowAll}
            </button>
            {flows.map((flow) => (
              <button key={flow.id} type="button" aria-pressed={activeFlow === flow.id} onClick={() => { setActiveFlow(flow.id); setSelected(null); }} className={`rounded-full border px-2 py-1 text-xs ${activeFlow === flow.id ? "border-vsc-accent bg-vsc-selected text-white" : "border-vsc-border text-vsc-muted"}`}>
                {tr(flow.label)}
              </button>
            ))}
          </div>
        )}
        <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 border-b border-vsc-border py-2">
          <button type="button" aria-label={labels.zoomIn} disabled={zoom >= MAX_ZOOM} onClick={() => setZoom((value) => Math.min(MAX_ZOOM, value + ZOOM_STEP))} className="rounded-sm p-2 text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent disabled:cursor-not-allowed disabled:opacity-50"><VscZoomIn aria-hidden="true" /></button>
          <button type="button" aria-label={labels.zoomOut} disabled={zoom <= MIN_ZOOM} onClick={() => setZoom((value) => Math.max(MIN_ZOOM, value - ZOOM_STEP))} className="rounded-sm p-2 text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent disabled:cursor-not-allowed disabled:opacity-50"><VscZoomOut aria-hidden="true" /></button>
          <span className="min-w-12 text-center text-xs text-vsc-text" aria-live="polite">{Math.round(scale * 100)}%</span>
          <button type="button" aria-label={labels.zoomReset} onClick={() => setZoom(1)} className="rounded-sm p-2 text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent"><VscScreenFull aria-hidden="true" /></button>
        </div>
        <div ref={scrollRef} className="relative mt-2 min-h-0 min-w-0 max-h-[70dvh] flex-1 overflow-auto" onClick={(event) => event.target === event.currentTarget && setSelected(null)} style={{ backgroundImage: "radial-gradient(var(--vsc-border) 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
          <div className="relative" style={{ width: layout.width * scale, height: layout.height * scale }}>
            <div className="absolute left-0 top-0" style={{ width: layout.width, height: layout.height, transform: `scale(${scale})`, transformOrigin: "0 0" }} onClick={(event) => event.target === event.currentTarget && setSelected(null)}>
              {groups.map((group) => {
                const memberPositions = group.members.map((id) => layout.positions.get(id)).filter(Boolean);
                if (!memberPositions.length) return null;
                const x = Math.min(...memberPositions.map((p) => p.x)) - 20;
                const y = Math.min(...memberPositions.map((p) => p.y)) - 40;
                const right = Math.max(...memberPositions.map((p) => p.x + NODE_WIDTH)) + 20;
                const bottom = Math.max(...memberPositions.map((p) => p.y + NODE_HEIGHT)) + 20;
                const icon = getNodeIcon(group.icon);
                const Icon = icon.Icon;
                const isSelected = selected?.type === "group" && selected.id === group.id;
                const membersActive = !selected || selected.type === "group" && group.members.includes(selected.id);
                return (
                  <div key={group.id} className="absolute z-0 rounded-md border border-dashed border-vsc-border bg-vsc-sidebar/40" style={{ left: x, top: y, width: right - x, height: bottom - y, opacity: selected?.type === "group" ? (isSelected ? 1 : 0.4) : 1 }}>
                    <button type="button" aria-pressed={isSelected} onClick={(event) => { event.stopPropagation(); toggleSelection({ type: "group", id: group.id }); }} className={`absolute left-3 top-2 flex items-center gap-1.5 rounded-sm px-1 py-0.5 font-mono text-xs text-vsc-muted hover:text-white ${isSelected ? "text-vsc-accent" : ""}`}>
                      <Icon aria-hidden="true" className={icon.color} size={14} />{tr(group.label)}
                    </button>
                  </div>
                );
              })}

              <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-visible" width={layout.width} height={layout.height} viewBox={`0 0 ${layout.width} ${layout.height}`}>
                <defs>
                  <marker id={`${markerPrefix}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="M0,0 L0,6 L8,3 z" fill="var(--vsc-muted)" /></marker>
                  <marker id={`${markerPrefix}-arrow-active`} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="M0,0 L0,6 L8,3 z" fill="var(--vsc-accent)" /></marker>
                </defs>
                {edgeLayouts.map(({ edge, edgeId, index, path }) => {
                  const isSelected = selected?.type === "edge" && selected.id === edgeId;
                  const isConnected = selected?.type === "node" && (edge.from === selected.id || edge.to === selected.id);
                  const inActiveFlow = activeFlow ? flowEdgeInfo.has(edgeId) : true;
                  const active = isSelected || isConnected || (activeFlow && inActiveFlow);
                  const opacity = activeFlow ? (inActiveFlow ? 1 : 0.15) : (!selected || isSelected || isConnected ? 1 : 0.4);
                  const marker = active ? `${markerPrefix}-arrow-active` : `${markerPrefix}-arrow`;
                  return (
                    <motion.path key={edgeId} d={path} fill="none" stroke={active ? "var(--vsc-accent)" : "var(--vsc-muted)"} strokeWidth={active ? 2 : 1.5} strokeDasharray={edge.dashed ? "2 5" : "6 6"} markerEnd={`url(#${marker})`} markerStart={edge.twoWay ? `url(#${marker})` : undefined} initial={prefersReducedMotion || edge.dashed ? false : { pathLength: 0 }} animate={{ pathLength: 1, opacity: edge.dashed ? Math.min(opacity, 0.7) : opacity }} transition={{ duration: prefersReducedMotion || edge.dashed ? 0 : 0.7, delay: prefersReducedMotion || edge.dashed ? 0 : index * 0.06 }} className={prefersReducedMotion || edge.dashed ? "" : "architecture-flow"} />
                  );
                })}
              </svg>

              {sortedNodes.map((node, index) => {
                const position = layout.positions.get(node.id);
                const icon = getNodeIcon(node.icon);
                const Icon = icon.Icon;
                const isSelected = selected?.type === "node" && selected.id === node.id;
                const inFlow = activeFlow && activeFlowData?.steps.some((step) => {
                  const edgeLayout = edgesById.get(step.edge);
                  return edgeLayout?.edge.from === node.id || edgeLayout?.edge.to === node.id;
                });
                const opacity = activeFlow ? (inFlow ? 1 : 0.35) : (!selected || isSelected ? 1 : (selected?.type === "group" && selectedGroup?.members.includes(node.id) ? 1 : 0.4));
                if (selected?.type === "group") {
                  // The group uses the membership rule above.
                }
                return (
                  <motion.button key={node.id} type="button" aria-pressed={isSelected} onClick={(event) => { event.stopPropagation(); toggleSelection({ type: "node", id: node.id }); }} initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: node.optional ? opacity * 0.85 : opacity, scale: isSelected ? 1.03 : 1 }} transition={{ duration: prefersReducedMotion ? 0 : 0.18, delay: prefersReducedMotion ? 0 : index * 0.035 }} className={`absolute z-20 flex items-center gap-2 rounded-md border bg-vsc-sidebar p-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent ${node.optional ? "border-dashed" : ""} ${isSelected ? "border-vsc-accent" : "border-vsc-border hover:border-vsc-accent"}`} style={{ left: position.x, top: position.y, width: NODE_WIDTH, height: NODE_HEIGHT }}>
                    {node.tag && <span className="absolute right-1.5 top-1.5 max-w-[120px] truncate rounded-full bg-vsc-hover px-1.5 py-0.5 text-[10px] text-vsc-muted">{tr(node.tag)}</span>}
                    {node.optional && <span className="absolute bottom-1.5 right-1.5 rounded-full border border-vsc-border bg-vsc-hover px-1.5 text-[10px] text-vsc-muted">{labels.optional}</span>}
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-vsc-editor"><Icon aria-hidden="true" className={icon.color} size={20} /></span>
                    <span className="flex min-w-0 flex-1 flex-col"><span className="line-clamp-2 text-sm text-white">{tr(node.label)}</span>{node.sublabel && <span className="truncate font-mono text-xs text-vsc-muted">{tr(node.sublabel)}</span>}</span>
                    {hasDetails(node) && <span aria-hidden="true" className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-vsc-accent" />}
                  </motion.button>
                );
              })}

              {edgeLayouts.map(({ edge, edgeId, midpoint }) => {
                const edgeText = tr(edge.label);
                if (!edgeText) return null;
                const isSelected = selected?.type === "edge" && selected.id === edgeId;
                const isConnected = selected?.type === "node" && (edge.from === selected.id || edge.to === selected.id);
                const inFlow = flowEdgeInfo.has(edgeId);
                const opacity = activeFlow ? (inFlow ? 1 : 0.15) : (!selected || isSelected || isConnected ? 1 : 0.4);
                const content = (
                  <>
                    {activeFlow && inFlow && <span className="mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-vsc-accent text-[9px] text-black">{flowEdgeInfo.get(edgeId).join("·")}</span>}
                    {edgeText}
                  </>
                );
                if (hasDetails(edge)) {
                  return <button key={edgeId} type="button" aria-pressed={isSelected} onClick={(event) => { event.stopPropagation(); toggleSelection({ type: "edge", id: edgeId }); }} className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border bg-vsc-sidebar px-2 py-1 text-xs text-vsc-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent ${isSelected ? "border-vsc-accent" : "border-vsc-border"}`} style={{ left: midpoint.x, top: midpoint.y, opacity }}>{content}</button>;
                }
                return <span key={edgeId} className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border border-vsc-border bg-vsc-sidebar px-2 py-1 text-xs text-vsc-text`} style={{ left: midpoint.x, top: midpoint.y, opacity }}>{content}</span>;
              })}
            </div>
          </div>
        </div>

        <ul className="sr-only" aria-label={labels.flowLabel}>
          {edgeLayouts.map(({ edge, edgeId }) => <li key={edgeId}>{tr(nodesById.get(edge.from)?.label)} → {tr(nodesById.get(edge.to)?.label)}{edge.label ? `: ${tr(edge.label)}` : ""}</li>)}
          {activeFlowData?.steps.map((step) => <li key={`${activeFlowData.id}-${step.edge}`}>{tr(step.text)}. {tr(nodesById.get(edgesById.get(step.edge)?.edge.from)?.label)} → {tr(nodesById.get(edgesById.get(step.edge)?.edge.to)?.label)}</li>)}
        </ul>
      </section>

      <aside aria-live="polite" className="min-h-0 min-w-0 overflow-auto rounded-md border border-vsc-border bg-vsc-sidebar p-3">
        {activeFlowData && (
          <section className="mb-3 border-b border-vsc-border pb-3">
            <h3 className="text-sm font-semibold text-white">{tr(activeFlowData.label)}</h3>
            {activeFlowData.desc && <p className="mt-1 text-sm leading-relaxed text-vsc-text">{tr(activeFlowData.desc)}</p>}
            <h4 className="mt-3 mb-1 text-xs text-vsc-muted">{labels.stepsLabel}</h4>
            <ol className="space-y-2">
              {activeFlowData.steps.map((step, index) => {
                const layoutStep = edgesById.get(step.edge);
                if (!layoutStep) return null;
                return <li key={`${step.edge}-${index}`}><button type="button" onClick={() => setSelected({ type: "edge", id: step.edge })} className="w-full rounded-sm text-left text-xs text-vsc-text hover:bg-vsc-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-vsc-accent"><span className="mr-1 font-mono text-vsc-accent">{index + 1}.</span>{tr(step.text)}<span className="mt-0.5 block text-[10px] text-vsc-muted">{tr(nodesById.get(layoutStep.edge.from)?.label)} → {tr(nodesById.get(layoutStep.edge.to)?.label)}{layoutStep.edge.label ? ` · ${tr(layoutStep.edge.label)}` : ""}</span></button></li>;
              })}
            </ol>
          </section>
        )}
        {selectedItem ? (
          <div>
            <h3 className="mb-3 border-b border-vsc-border pb-3 text-sm font-semibold text-white">{title}</h3>
            {details.length ? <div className="space-y-3">{details.map((item) => <section key={item.key}><h4 className="mb-1 text-xs text-vsc-muted">{item.label}</h4><p className="text-sm leading-relaxed text-vsc-text">{item.value}</p></section>)}</div> : <p className="text-sm leading-relaxed text-vsc-text">{title}</p>}
          </div>
        ) : !activeFlowData ? <p className="text-sm leading-relaxed text-vsc-muted">{labels.archHint}</p> : null}
      </aside>
    </div>
  );
}
