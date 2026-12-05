import { motion } from "motion/react";

const motifs = {
  dsa: {
    index: "01",
    label: "STRUCTURE / EXECUTION",
    title: "From shape to decision",
    note: "Data structures turn memory into navigable relationships.",
    nodes: [[18, 50], [42, 24], [42, 76], [68, 12], [68, 38], [68, 62], [68, 88]],
    edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]],
  },
  sdlc: {
    index: "02",
    label: "SYSTEM / DELIVERY",
    title: "Ideas become feedback",
    note: "A delivery system is a loop with evidence at every handoff.",
    nodes: [[18, 50], [38, 20], [62, 20], [82, 50], [62, 80], [38, 80]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
  },
  architecture: {
    index: "03",
    label: "SYSTEM / BOUNDARIES",
    title: "Boundaries carry intent",
    note: "Architecture makes responsibilities and dependencies visible.",
    nodes: [[18, 50], [42, 28], [42, 72], [68, 28], [68, 72], [88, 50]],
    edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]],
  },
  grc: {
    index: "04",
    label: "CONTROL / EVIDENCE",
    title: "Make risk discussable",
    note: "Governance connects decisions, obligations, controls, and proof.",
    nodes: [[18, 50], [42, 25], [42, 75], [68, 50], [88, 25], [88, 75]],
    edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]],
  },
  cloud: {
    index: "05",
    label: "INFRASTRUCTURE / FLOW",
    title: "Follow the request",
    note: "Cloud architecture is a set of paths, boundaries, and trade-offs.",
    nodes: [[15, 50], [37, 25], [37, 75], [63, 25], [63, 75], [87, 50]],
    edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]],
  },
  ml: {
    index: "06",
    label: "DATA / TRANSFORMATION",
    title: "Inputs become signals",
    note: "Machine learning transforms examples into measurable predictions.",
    nodes: [[15, 50], [35, 25], [35, 75], [60, 36], [60, 64], [87, 50]],
    edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]],
  },
};

function ChapterAtmosphere({ topic }) {
  const motif = motifs[topic] ?? motifs.dsa;

  return (
    <aside className={`chapter-atmosphere chapter-atmosphere--${topic}`} aria-label={`${motif.label} visual guide`}>
      <div className="chapter-atmosphere__copy">
        <span>{motif.index} / {motif.label}</span>
        <strong>{motif.title}</strong>
        <p>{motif.note}</p>
      </div>
      <motion.svg viewBox="0 0 100 100" role="img" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}>
        <title>{motif.title}</title>
        <desc>{motif.note}</desc>
        <g className="chapter-atmosphere__grid" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => <path d={`M${index * 20} 0V100M0 ${index * 20}H100`} key={index} />)}
        </g>
        {motif.edges.map(([from, to]) => <line x1={motif.nodes[from][0]} y1={motif.nodes[from][1]} x2={motif.nodes[to][0]} y2={motif.nodes[to][1]} key={`${from}-${to}`} />)}
        {motif.nodes.map(([x, y], index) => <motion.g key={`${x}-${y}`} animate={{ opacity: [0.45, 1, 0.45] }} transition={{ duration: 2.8, repeat: Infinity, delay: index * .12 }}><circle cx={x} cy={y} r="3.8" /><text x={x} y={y + 1.2} textAnchor="middle">{String(index + 1).padStart(2, "0")}</text></motion.g>)}
      </motion.svg>
      <div className="chapter-atmosphere__legend"><i /> live relationship map</div>
    </aside>
  );
}

export default ChapterAtmosphere;
