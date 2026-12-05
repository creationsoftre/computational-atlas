import { motion } from "motion/react";
import TechnicalAtlasHero from "./TechnicalAtlasHero";
import AtlasScrollScene from "./AtlasScrollScene";
import { disciplines } from "../data/atlasRegistry";

function TopicLanding({ onSelect, onAtlas }) {
  return <main className="atlas-home">
    <div className="atlas-home__grain" aria-hidden="true" />
    <div className="atlas-home__scanline" aria-hidden="true" />
    <div className="atlas-home__content">
      <header className="atlas-masthead"><a className="atlas-wordmark" href="#top" aria-label="Computational Atlas home"><img className="atlas-wordmark__image" src={`${import.meta.env.BASE_URL}brand/wordmark-horizontal-dark.svg`} alt="Computational Atlas" /></a><div className="atlas-masthead__status"><span className="atlas-status-dot" /> <span>ATLAS / 03.1</span><span className="atlas-masthead__rule" /><span>COMPUTING TOPICS</span></div><button type="button" className="atlas-map-button" aria-controls="knowledge-atlas" onPointerDown={onAtlas} onClick={onAtlas}><span>Knowledge Atlas</span><b>⌘ K</b></button></header>
      <section className="atlas-home__hero" id="top">
        <div className="atlas-home__hero-copy"><p className="atlas-kicker atlas-home__eyebrow"><span /> COMPUTATIONAL ATLAS / TOPICS</p><h1>How computing<br /><em>fits together.</em></h1><p className="atlas-home__lede">Learn the ideas behind software<span className="atlas-mobile-break"><br /></span> from data structures and algorithms<span className="atlas-mobile-break"><br /></span> to networks, cloud systems, and machine learning.</p><div className="atlas-home__actions"><button className="atlas-primary-action" type="button" onClick={() => onSelect("dsa")}><span>Start with data structures</span><b>↘</b></button><button className="atlas-secondary-action" type="button" aria-controls="knowledge-atlas" onPointerDown={onAtlas} onClick={onAtlas}><span>View all topics</span><b>⌘ K</b></button></div><div className="atlas-home__signals"><span><b>{String(disciplines.length).padStart(2, "0")}</b> topics</span><span><b>∞</b> linked concepts</span><span><b>↗</b> interactive diagrams</span></div></div>
        <TechnicalAtlasHero />
        <div className="atlas-home__hero-index" aria-hidden="true"><span>00 / {String(disciplines.length).padStart(2, "0")}</span><span>SCROLL TO EXPLORE</span></div>
      </section>
      <AtlasScrollScene />
      <section className="atlas-directory" aria-labelledby="atlas-directory-title"><div className="atlas-directory__heading"><div><p className="atlas-kicker">TOPICS</p><h2 id="atlas-directory-title">Choose a topic.</h2></div><p>Each topic explains one part of computing and shows how it connects to the others. Start anywhere and move between related ideas as you go.</p></div><div className="atlas-directory__rows">{disciplines.map((discipline, index) => <motion.button className={`atlas-trail atlas-trail--${discipline.accent}`} data-gsap-card type="button" onClick={() => onSelect(discipline.id)} key={discipline.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ delay: index * .04 }}><span className="atlas-trail__number">{discipline.number}</span><span className="atlas-trail__signal" aria-hidden="true"><i /><i /><i /></span><span className="atlas-trail__label">{discipline.label}</span><span className="atlas-trail__description">{discipline.description}</span><span className="atlas-trail__enter">Open <b>↗</b></span></motion.button>)}</div></section>
      <section className="atlas-home__manifesto"><p className="atlas-kicker">ABOUT THIS GUIDE</p><div><h2>Start with one idea.<br /><em>See what it connects to.</em></h2><p>Use this guide when you need a clear explanation, a useful diagram, or a way to compare technical choices. There is no required order. Follow the topic that helps you right now.</p></div></section>
      <footer className="atlas-home__footer"><span>COMPUTATIONAL ATLAS</span><span>EXPLANATIONS, DIAGRAMS, AND REFERENCES</span></footer>
    </div>
  </main>;
}

export default TopicLanding;
