import { motion } from "motion/react";
import { concepts, getDiscipline, getRelatedConcepts } from "../data/atlasRegistry";

function ChapterConnections({ topic, onNavigate }) {
  const own = concepts.filter((concept) => concept.discipline === topic).slice(0, 3);
  const cross = getRelatedConcepts(own[0]?.id).filter((concept) => concept.discipline !== topic).slice(0, 2);
  const links = [...own, ...cross];
  return <aside className="chapter-connections" aria-label="Related concepts"><div className="chapter-connections__intro"><span className="atlas-kicker">NEXT CONNECTIONS</span><strong>Follow the mechanism</strong><p>{getDiscipline(topic)?.description}</p></div><div className="chapter-connections__links">{links.map((concept, index) => <motion.button type="button" onClick={() => onNavigate(concept.discipline, concept.anchor, concept.id)} whileHover={{ y: -3 }} key={concept.id}><span>{String(index + 1).padStart(2, "0")}</span><b>{concept.title}</b><small>{concept.discipline === topic ? "Within this region" : getDiscipline(concept.discipline)?.shortLabel}</small></motion.button>)}</div></aside>;
}

export default ChapterConnections;
