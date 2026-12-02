import { useEffect, useState } from "react";
import { motion } from "motion/react";

const states = [
  { label: "Binary → logic", note: "Information becomes operations.", nodes: [[18, 30], [34, 62], [50, 30], [66, 62], [82, 30]], edges: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  { label: "Structures → graph", note: "Data becomes relationships.", nodes: [[18, 52], [37, 25], [37, 76], [62, 25], [62, 76], [82, 52]], edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]] },
  { label: "Systems → topology", note: "Components become a system.", nodes: [[20, 52], [42, 30], [42, 74], [66, 30], [66, 74], [86, 52]], edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]] },
];

function TechnicalAtlasHero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % states.length), 4800);
    return () => window.clearInterval(timer);
  }, []);
  const scene = states[active];
  return <div className="atlas-hero" aria-label="Animated technical atlas illustration"><div className="atlas-hero__topline"><span>LIVE ATLAS / {String(active + 1).padStart(2, "0")}</span><strong>{scene.label}</strong></div><svg viewBox="0 0 100 100" role="img"><title>Computational relationships reorganize into a technical diagram</title><desc>{scene.note}</desc><g className="atlas-hero__grid">{Array.from({ length: 8 }, (_, index) => <path d={`M${index * 14} 0V100M0 ${index * 14}H100`} key={index} />)}</g><motion.g key={active} initial={{ opacity: 0, scale: .86, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, ease: "easeOut" }}>{scene.edges.map(([from, to]) => <line x1={scene.nodes[from][0]} y1={scene.nodes[from][1]} x2={scene.nodes[to][0]} y2={scene.nodes[to][1]} key={`${from}-${to}`} />)}{scene.nodes.map(([x, y], index) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="3.7" /><text x={x} y={y + 1} textAnchor="middle">{index + 1}</text></g>)}</motion.g></svg><div className="atlas-hero__legend"><span><i /> active relationship</span><span>{scene.note}</span></div><div className="atlas-hero__controls" role="tablist" aria-label="Illustration states">{states.map((item, index) => <button type="button" role="tab" aria-selected={active === index} className={active === index ? "active" : ""} onClick={() => setActive(index)} key={item.label}>{String(index + 1).padStart(2, "0")}</button>)}</div></div>;
}

export default TechnicalAtlasHero;
