import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { conceptById, concepts, disciplines, getConceptRelationships, getDiscipline, getRelatedConcepts, relationships } from "../data/atlasRegistry";

const positions = {
  "big-o": [18, 18], "data-structures": [34, 32], sorting: [18, 54], "query-plans": [37, 70],
  requirements: [56, 16], testing: [73, 28], deployment: [88, 44], "architecture-boundaries": [52, 43], patterns: [67, 58], refactoring: [53, 76],
  risk: [82, 75], controls: [91, 90], continuity: [65, 90], "cloud-networking": [30, 89], "load-balancing": [14, 78], "cloud-security": [7, 57], observability: [8, 35],
  preprocessing: [42, 12], models: [30, 6], "responsible-ai": [8, 8],
  dns: [76, 8], http: [88, 14], tls: [88, 30], "tcp-udp": [78, 27], routing: [88, 48], subnetting: [61, 58], "reverse-proxy": [80, 56], "network-security": [88, 72], "network-observability": [77, 87],
  binary: [45, 5], cpu: [58, 5], registers: [71, 5], "memory-hierarchy": [45, 84], cache: [59, 90], compilation: [74, 90],
  processes: [18, 7], threads: [31, 5], scheduling: [22, 22], concurrency: [36, 20], "virtual-memory": [18, 36], "system-calls": [32, 42], filesystems: [20, 55],
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function readExplorationHistory() {
  try {
    return JSON.parse(window.sessionStorage.getItem("computational-atlas-exploration") || "[]");
  } catch {
    return [];
  }
}

function wrapConceptTitle(title, maxCharacters = 15) {
  const words = title.split(" ");
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && candidate.length > maxCharacters) {
      lines.push(line);
      line = word;
    } else line = candidate;
  });

  if (line) lines.push(line);
  return lines;
}

function ConceptMap({ filteredConcepts, selectedId, onSelect, focusMode, zoom, pan, onPanChange, onZoomChange }) {
  const svgRef = useRef(null);
  const dragRef = useRef(null);
  const visibleIds = new Set(filteredConcepts.map((concept) => concept.id));
  const focusIds = new Set([selectedId, ...getConceptRelationships(selectedId).map(({ concept }) => concept.id)]);
  const viewWidth = 100 / zoom;
  const viewHeight = 100 / zoom;
  const viewX = clamp(pan.x, 0, 100 - viewWidth);
  const viewY = clamp(pan.y, 0, 100 - viewHeight);

  const handlePointerDown = (event) => {
    if (event.target.closest?.(".knowledge-atlas__svg-node")) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, rect };
    svgRef.current.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    const { x, y, rect } = dragRef.current;
    onPanChange({ x: pan.x - ((event.clientX - x) / rect.width) * viewWidth, y: pan.y - ((event.clientY - y) / rect.height) * viewHeight });
    dragRef.current = { ...dragRef.current, x: event.clientX, y: event.clientY };
  };

  const stopDragging = () => { dragRef.current = null; };

  return <svg ref={svgRef} className="knowledge-atlas__map" viewBox={`${viewX} ${viewY} ${viewWidth} ${viewHeight}`} role="application" aria-label="Interconnected map of technical concepts" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={stopDragging} onPointerCancel={stopDragging} onWheel={(event) => { event.preventDefault(); onZoomChange(clamp(zoom + (event.deltaY < 0 ? .15 : -.15), 1, 3)); }}>
    <title>Knowledge Atlas relationship map</title>
    <desc>Drag to pan, use the wheel or controls to zoom, and select a concept to focus its technical relationships.</desc>
    <defs><filter id="atlas-glow"><feGaussianBlur stdDeviation="1.6" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
    <g className="knowledge-atlas__map-grid" aria-hidden="true">{Array.from({ length: 11 }, (_, index) => <path d={`M${index * 10} 0V100M0 ${index * 10}H100`} key={index} />)}</g>
    <g className="knowledge-atlas__edges" aria-hidden="true">{relationships.map((relationship) => {
      if (!visibleIds.has(relationship.from) || !visibleIds.has(relationship.to)) return null;
      const start = positions[relationship.from]; const end = positions[relationship.to];
      if (!start || !end) return null;
      const active = selectedId === relationship.from || selectedId === relationship.to;
      const dimmed = focusMode && !focusIds.has(relationship.from) && !focusIds.has(relationship.to);
      return <g className={dimmed ? "is-dimmed" : ""} key={`${relationship.from}-${relationship.to}`}><line className={active ? "is-active" : ""} x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} /><title>{relationship.type}</title>{active && <text className="knowledge-atlas__edge-label" x={(start[0] + end[0]) / 2} y={(start[1] + end[1]) / 2}>{relationship.type}</text>}</g>;
    })}</g>
    {filteredConcepts.map((concept) => {
      const [x, y] = positions[concept.id] ?? [50, 50];
      const discipline = getDiscipline(concept.discipline);
      const active = selectedId === concept.id;
      const dimmed = focusMode && !focusIds.has(concept.id);
      const lines = wrapConceptTitle(concept.title);
      const multiLine = lines.length > 1;
      const boxHeight = multiLine ? 8.8 : 7;
      const textStart = multiLine ? -2.3 : -.45;
      const dotY = multiLine ? 3.15 : 1.85;
      const handleKeyDown = (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(concept.id); } };

      return <g className={`knowledge-atlas__svg-node knowledge-atlas__svg-node--${discipline.accent} ${active ? "is-selected" : ""} ${dimmed ? "is-dimmed" : ""}`} transform={`translate(${x} ${y})`} role="button" tabIndex="0" aria-label={`Explore ${concept.title}`} aria-pressed={active} onClick={() => onSelect(concept.id)} onKeyDown={handleKeyDown} key={concept.id}>
        <rect x="-8.4" y={-(boxHeight / 2)} width="16.8" height={boxHeight} rx=".45" />
        <text x="0" y={textStart} textAnchor="middle">{lines.map((line, index) => <tspan x="0" dy={index === 0 ? 0 : 1.8} key={line}>{line}</tspan>)}</text>
        <circle cx="0" cy={dotY} r="1.1" />
      </g>;
    })}
  </svg>;
}

function KnowledgeAtlas({ open = false, onClose, onNavigate }) {
  const [query, setQuery] = useState("");
  const [discipline, setDiscipline] = useState("all");
  const [selectedId, setSelectedId] = useState("cloud-networking");
  const [focusMode, setFocusMode] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [history, setHistory] = useState(readExplorationHistory);
  const filteredConcepts = useMemo(() => concepts.filter((concept) => (discipline === "all" || concept.discipline === discipline) && `${concept.title} ${concept.description} ${concept.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [discipline, query]);
  const selected = filteredConcepts.find((concept) => concept.id === selectedId) ?? conceptById[selectedId] ?? filteredConcepts[0] ?? concepts[0];
  const related = getRelatedConcepts(selected.id);
  const selectedRelationships = getConceptRelationships(selected.id);

  const select = (id, { record = true } = {}) => {
    setSelectedId(id);
    if (!record) return;
    setHistory((current) => {
      const next = [{ id, title: conceptById[id]?.title ?? id }, ...current.filter((item) => item.id !== id)].slice(0, 6);
      try { window.sessionStorage.setItem("computational-atlas-exploration", JSON.stringify(next)); } catch { /* Session history is an enhancement, not a dependency. */ }
      return next;
    });
  };

  const resetMap = () => { setZoom(1); setPan({ x: 0, y: 0 }); };
  const navigate = (concept) => onNavigate?.(concept.discipline, concept.anchor, concept.id);

  return <AnimatePresence>{open && <motion.aside className="knowledge-atlas" role="dialog" aria-modal="true" aria-labelledby="knowledge-atlas-title" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .5, ease: [0.22, 1, 0.36, 1] }}>
    <div className="knowledge-atlas__head"><div><p className="atlas-kicker">KNOWLEDGE ATLAS / 02</p><h2 id="knowledge-atlas-title">How the topics connect.</h2><p>Select a concept to focus its mechanism, then follow the relationship trail into the compendium.</p></div><button type="button" className="knowledge-atlas__close" onClick={onClose} aria-label="Close Knowledge Atlas">Close <span>Esc</span></button></div>
    <div className="knowledge-atlas__filters"><label><span>Search topics</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try load balancing" /></label><div className="knowledge-atlas__discipline-filters" role="tablist" aria-label="Filter concepts by discipline"><button className={discipline === "all" ? "is-active" : ""} type="button" onClick={() => setDiscipline("all")}>All topics</button>{disciplines.map((item) => <button className={discipline === item.id ? "is-active" : ""} type="button" onClick={() => setDiscipline(item.id)} key={item.id}>{item.shortLabel}</button>)}</div></div>
    <div className="knowledge-atlas__body"><div className="knowledge-atlas__figure"><div className="knowledge-atlas__map-tools" aria-label="Map controls"><button type="button" onClick={() => setZoom((value) => clamp(value + .2, 1, 3))} aria-label="Zoom in">+</button><button type="button" onClick={() => setZoom((value) => clamp(value - .2, 1, 3))} aria-label="Zoom out">−</button><button type="button" onClick={resetMap}>Fit map</button><button type="button" className={focusMode ? "is-active" : ""} onClick={() => setFocusMode((value) => !value)} aria-pressed={focusMode}>{focusMode ? "Focused view" : "Show all"}</button></div><ConceptMap filteredConcepts={filteredConcepts} selectedId={selected.id} onSelect={select} focusMode={focusMode} zoom={zoom} pan={pan} onPanChange={setPan} onZoomChange={setZoom} /><div className="knowledge-atlas__figure-caption"><span><i /> {focusMode ? "focused relationship field" : "full relationship field"}</span><span>{filteredConcepts.length} concepts shown</span></div></div><div className="knowledge-atlas__detail"><AnimatePresence mode="wait"><motion.div key={selected.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .25 }}><p className="atlas-kicker">{getDiscipline(selected.discipline).number} / {getDiscipline(selected.discipline).label}</p><h3>{selected.title}</h3><p>{selected.description}</p><div className="knowledge-atlas__tags">{selected.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>{selected.figure && <div className="knowledge-atlas__figure-id"><span>Technical figure</span><code>{selected.figure}</code></div>}<div className="knowledge-atlas__relationships"><span>Relationship field</span>{selectedRelationships.slice(0, 5).map(({ concept, type }) => <small key={`${type}-${concept.id}`}><b>{type}</b>{concept.title}</small>)}</div><div className="knowledge-atlas__connections"><span>Related topics</span>{related.map((concept) => { const relationship = selectedRelationships.find(({ concept: relatedConcept }) => relatedConcept.id === concept.id); return <button type="button" onClick={() => select(concept.id)} key={concept.id}><b>{concept.title}</b><small>{relationship?.type ?? "Related mechanism"} · {concept.description}</small></button>; })}</div><button className="knowledge-atlas__enter" type="button" onClick={() => navigate(selected)}>Open {selected.title} <span>↗</span></button></motion.div></AnimatePresence></div></div>
    <div className="knowledge-atlas__history" aria-label="Recent exploration trail"><span className="atlas-kicker">RECENT TRAIL</span>{history.length ? history.map((item) => <button type="button" onClick={() => select(item.id, { record: false })} key={item.id}>{item.title}</button>) : <small>Select a concept to start a session trail.</small>}</div>
    <div className="knowledge-atlas__mobile-list"><span className="atlas-kicker">LIST VIEW / TOUCH FRIENDLY</span>{filteredConcepts.map((concept) => <button type="button" onClick={() => select(concept.id)} className={selected.id === concept.id ? "is-selected" : ""} key={concept.id}><span>{getDiscipline(concept.discipline).number}</span><strong>{concept.title}</strong><small>{concept.description}</small></button>)}</div>
  </motion.aside>}</AnimatePresence>;
}

export default KnowledgeAtlas;
