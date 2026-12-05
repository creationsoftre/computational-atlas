import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const scenes = [
  { label: "Binary → logic", note: "Information becomes operations.", color: "#42d9c8", nodes: [[14, 50], [31, 28], [31, 72], [52, 28], [52, 72], [73, 50], [90, 50]], edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6]] },
  { label: "Structures and graphs", note: "Data can be represented as relationships.", color: "#f97316", nodes: [[18, 50], [37, 23], [37, 77], [63, 23], [63, 77], [82, 50]], edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [1, 4], [2, 3]] },
  { label: "Systems → topology", note: "Components become a system.", color: "#699bff", nodes: [[12, 50], [30, 22], [30, 78], [52, 22], [52, 78], [74, 50], [90, 50]], edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6]] },
  { label: "Signals and decisions", note: "Evidence helps guide the next decision.", color: "#b69cff", nodes: [[15, 50], [36, 50], [57, 24], [57, 76], [79, 50], [92, 50]], edges: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]] },
];

function TechnicalAtlasHero() {
  const [active, setActive] = useState(0);
  const scene = scenes[active];
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % scenes.length), 4800);
    return () => window.clearInterval(timer);
  }, []);
  return <div className="atlas-hero" style={{ "--scene-accent": scene.color }} aria-label="Animated technical atlas illustration">
    <div className="atlas-hero__topline"><span>LIVE ATLAS / {String(active + 1).padStart(2, "0")}</span><strong>{scene.label}</strong><i>∿</i></div>
    <svg viewBox="0 0 100 100" role="img"><title>Computational relationships reorganize into a technical diagram</title><desc>{scene.note}</desc><g className="atlas-hero__grid" aria-hidden="true">{Array.from({ length: 11 }, (_, index) => <path d={`M${index * 10} 0V100M0 ${index * 10}H100`} key={index} />)}</g><AnimatePresence initial={false} mode="sync"><motion.g key={active} initial={{ opacity: 0, scale: .92, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: .98, rotate: 3 }} transition={{ duration: .45, ease: [0.22, 1, 0.36, 1] }}>{scene.edges.map(([from, to]) => <motion.line initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} x1={scene.nodes[from][0]} y1={scene.nodes[from][1]} x2={scene.nodes[to][0]} y2={scene.nodes[to][1]} key={`${from}-${to}`} />)}{scene.nodes.map(([x, y], index) => <motion.g key={`${x}-${y}`} animate={{ opacity: [0.55, 1, .55] }} transition={{ duration: 2.4, repeat: Infinity, delay: index * .12 }}><circle cx={x} cy={y} r="4.1" /><text x={x} y={y + 1.25} textAnchor="middle">{String(index + 1).padStart(2, "0")}</text></motion.g>)}</motion.g></AnimatePresence></svg>
    <div className="atlas-hero__legend"><span><i /> active relationship</span><span>{scene.note}</span></div>
    <div className="atlas-hero__controls" role="tablist" aria-label="Illustration states">{scenes.map((item, index) => <button type="button" role="tab" aria-selected={active === index} className={active === index ? "active" : ""} onClick={() => setActive(index)} key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><small>{item.label.split(" → ")[0]}</small></button>)}</div>
  </div>;
}

export default TechnicalAtlasHero;
