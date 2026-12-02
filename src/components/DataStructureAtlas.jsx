import { motion } from "motion/react";

function DataStructureAtlas() {
  const nodes = [[50, 16], [28, 39], [72, 39], [16, 67], [40, 67], [60, 67], [84, 67]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  return <div className="dsa-atlas" aria-label="Binary tree visual with algorithm execution annotations"><div className="dsa-atlas__label"><span>STRUCTURE / TREE</span><strong>O(log n)</strong></div><svg viewBox="0 0 100 82" role="img"><title>Binary tree technical illustration</title><desc>Nodes branch into a balanced binary tree with an execution path highlighted.</desc><g className="dsa-atlas__grid">{Array.from({ length: 7 }, (_, index) => <path d={`M${index * 16} 0V82M0 ${index * 16}H100`} key={index} />)}</g>{edges.map(([from, to]) => <line x1={nodes[from][0]} y1={nodes[from][1]} x2={nodes[to][0]} y2={nodes[to][1]} key={`${from}-${to}`} />)}{nodes.map(([x, y], index) => <motion.g key={`${x}-${y}`} animate={{ opacity: index < 4 ? [0.55, 1, .55] : .65 }} transition={{ duration: 2.2, repeat: Infinity, delay: index * .1 }}><circle cx={x} cy={y} r="4.5" /><text x={x} y={y + 1.3} textAnchor="middle">{index + 1}</text></motion.g>)}</svg><div className="dsa-atlas__legend"><span>compare</span><span>traverse</span><span>measure</span></div></div>;
}

export default DataStructureAtlas;
