import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { conceptById, concepts, disciplines, getDiscipline, getRelatedConcepts } from "../data/atlasRegistry";

const positions = {
  "big-o": [18, 18], "data-structures": [34, 32], sorting: [18, 54], "query-plans": [37, 70],
  requirements: [56, 16], testing: [73, 28], deployment: [88, 44], "architecture-boundaries": [52, 43], patterns: [67, 58], refactoring: [53, 76],
  risk: [82, 75], controls: [91, 90], continuity: [65, 90], "cloud-networking": [30, 89], "load-balancing": [14, 78], "cloud-security": [7, 57], observability: [8, 35],
  preprocessing: [42, 12], models: [30, 6], "responsible-ai": [8, 8],
};

const edgePairs = concepts.flatMap((concept) => concept.related.map((related) => [concept.id, related]));

function wrapConceptTitle(title, maxCharacters = 15) {
  const words = title.split(" ");
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && candidate.length > maxCharacters) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });

  if (line) lines.push(line);
  return lines;
}

function ConceptMap({ filteredConcepts, selectedId, onSelect }) {
  const visibleIds = new Set(filteredConcepts.map((concept) => concept.id));
  const visibleEdges = edgePairs.filter(([from, to]) => visibleIds.has(from) && visibleIds.has(to));

  return <svg className="knowledge-atlas__map" viewBox="0 0 100 100" role="img" aria-label="Interconnected map of technical concepts">
    <title>Knowledge Atlas relationship map</title>
    <desc>Concepts are connected across data, delivery, architecture, cloud, governance, and machine learning.</desc>
    <defs><filter id="atlas-glow"><feGaussianBlur stdDeviation="1.6" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
    <g className="knowledge-atlas__map-grid" aria-hidden="true">{Array.from({ length: 11 }, (_, index) => <path d={`M${index * 10} 0V100M0 ${index * 10}H100`} key={index} />)}</g>
    <g className="knowledge-atlas__edges" aria-hidden="true">{visibleEdges.map(([from, to]) => {
      const start = positions[from]; const end = positions[to]; const active = selectedId === from || selectedId === to;
      return <line className={active ? "is-active" : ""} x1={start?.[0]} y1={start?.[1]} x2={end?.[0]} y2={end?.[1]} key={`${from}-${to}`} />;
    })}</g>
    {filteredConcepts.map((concept) => {
      const [x, y] = positions[concept.id] ?? [50, 50];
      const discipline = getDiscipline(concept.discipline);
      const active = selectedId === concept.id;
      const lines = wrapConceptTitle(concept.title);
      const multiLine = lines.length > 1;
      const boxHeight = multiLine ? 8.8 : 7;
      const textStart = multiLine ? -2.3 : -.45;
      const dotY = multiLine ? 3.15 : 1.85;
      const handleKeyDown = (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(concept.id); } };

      return <g className={`knowledge-atlas__svg-node knowledge-atlas__svg-node--${discipline.accent} ${active ? "is-selected" : ""}`} transform={`translate(${x} ${y})`} role="button" tabIndex="0" aria-label={`Explore ${concept.title}`} aria-pressed={active} onClick={() => onSelect(concept.id)} onKeyDown={handleKeyDown} key={concept.id}>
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
  const filteredConcepts = useMemo(() => concepts.filter((concept) => (discipline === "all" || concept.discipline === discipline) && `${concept.title} ${concept.description} ${concept.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [discipline, query]);
  const selected = filteredConcepts.find((concept) => concept.id === selectedId) ?? filteredConcepts[0] ?? conceptById[selectedId] ?? concepts[0];
  const related = getRelatedConcepts(selected.id);
  const select = (id) => setSelectedId(id);
  const navigate = (concept) => onNavigate?.(concept.discipline, concept.anchor);

  return <AnimatePresence>{open && <motion.aside className="knowledge-atlas" role="dialog" aria-modal="true" aria-labelledby="knowledge-atlas-title" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .5, ease: [0.22, 1, 0.36, 1] }}>
    <div className="knowledge-atlas__head"><div><p className="atlas-kicker">KNOWLEDGE ATLAS</p><h2 id="knowledge-atlas-title">How the topics connect.</h2><p>Select a concept to see related ideas, then open the matching section of the guide.</p></div><button type="button" className="knowledge-atlas__close" onClick={onClose} aria-label="Close Knowledge Atlas">Close <span>Esc</span></button></div>
    <div className="knowledge-atlas__filters"><label><span>Search topics</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try load balancing" /></label><div className="knowledge-atlas__discipline-filters" role="tablist" aria-label="Filter concepts by discipline"><button className={discipline === "all" ? "is-active" : ""} type="button" onClick={() => setDiscipline("all")}>All topics</button>{disciplines.map((item) => <button className={discipline === item.id ? "is-active" : ""} type="button" onClick={() => setDiscipline(item.id)} key={item.id}>{item.shortLabel}</button>)}</div></div>
    <div className="knowledge-atlas__body"><div className="knowledge-atlas__figure"><ConceptMap filteredConcepts={filteredConcepts} selectedId={selected.id} onSelect={select} /><div className="knowledge-atlas__figure-caption"><span><i /> related topic</span><span>{filteredConcepts.length} topics shown</span></div></div><div className="knowledge-atlas__detail"><AnimatePresence mode="wait"><motion.div key={selected.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .25 }}><p className="atlas-kicker">{getDiscipline(selected.discipline).number} / {getDiscipline(selected.discipline).label}</p><h3>{selected.title}</h3><p>{selected.description}</p><div className="knowledge-atlas__tags">{selected.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div><div className="knowledge-atlas__connections"><span>Related topics</span>{related.map((concept) => <button type="button" onClick={() => select(concept.id)} key={concept.id}><b>{concept.title}</b><small>{concept.description}</small></button>)}</div><button className="knowledge-atlas__enter" type="button" onClick={() => navigate(selected)}>Open {selected.title} <span>↗</span></button></motion.div></AnimatePresence></div></div>
    <div className="knowledge-atlas__mobile-list"><span className="atlas-kicker">LIST VIEW / TOUCH FRIENDLY</span>{filteredConcepts.map((concept) => <button type="button" onClick={() => select(concept.id)} className={selected.id === concept.id ? "is-selected" : ""} key={concept.id}><span>{getDiscipline(concept.discipline).number}</span><strong>{concept.title}</strong><small>{concept.description}</small></button>)}</div>
  </motion.aside>}</AnimatePresence>;
}

export default KnowledgeAtlas;
