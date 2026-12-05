import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import GsapEffects from "./components/GsapEffects";
import AtlasBackground from "./components/AtlasBackground";
import Navigation from "./components/Navigation";
import TopicLanding from "./components/TopicLanding";
import ChapterAtmosphere from "./components/ChapterAtmosphere";
import ChapterConnections from "./components/ChapterConnections";
import StudyReview from "./components/StudyReview";
import { disciplines } from "./data/atlasRegistry";
import "./App.css";
import "./atlas-system.css";
import "./computational-atlas.css";
import "./atlas-background.css";

const topicOrder = disciplines.map(({ id }) => id);
const DataStructuresChapter = lazy(() => import("./components/DataStructuresChapter"));
const SdlcChapter = lazy(() => import("./components/SdlcChapter"));
const ArchitectureChapter = lazy(() => import("./components/ArchitectureChapter"));
const GrcChapter = lazy(() => import("./components/GrcChapter"));
const CloudChapter = lazy(() => import("./components/CloudChapter"));
const MachineLearningChapter = lazy(() => import("./components/MachineLearningChapter"));
const NetworkingChapter = lazy(() => import("./components/NetworkingChapter"));
const ComputerArchitectureChapter = lazy(() => import("./components/ComputerArchitectureChapter"));
const OperatingSystemsChapter = lazy(() => import("./components/OperatingSystemsChapter"));
const KnowledgeAtlas = lazy(() => import("./components/KnowledgeAtlas"));

function readLocation() {
  const params = new URLSearchParams(window.location.search);
  const topicValue = params.get("topic");
  return {
    topic: topicOrder.includes(topicValue) ? topicValue : null,
    section: params.get("section") || null,
    concept: params.get("concept") || null,
  };
}

function scrollToAnchor(anchor, behavior = "smooth") {
  let cancelled = false;
  const started = performance.now();
  const seek = () => {
    if (cancelled) return;
    const target = document.getElementById(anchor);
    if (target) {
      target.scrollIntoView({ behavior, block: "start" });
      return;
    }
    if (performance.now() - started < 6000) window.requestAnimationFrame(seek);
  };
  window.requestAnimationFrame(seek);
  return () => { cancelled = true; };
}

function App() {
  const [location, setLocation] = useState(readLocation);
  const { topic } = location;
  const [direction, setDirection] = useState(1);
  const [atlasOpen, setAtlasOpen] = useState(() => new URLSearchParams(window.location.search).get("atlas") === "open");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.dataset.topic = topic ?? "home";
    return () => { delete document.body.dataset.topic; };
  }, [topic]);

  useEffect(() => {
    const syncLocation = () => {
      const nextLocation = readLocation();
      setLocation(nextLocation);
      setAtlasOpen(new URLSearchParams(window.location.search).get("atlas") === "open");
    };
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setAtlasOpen((value) => !value);
      }
      if (event.key === "Escape") setAtlasOpen(false);
    };
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("keydown", handleShortcut);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const setAtlasUrlState = (open) => {
    const params = new URLSearchParams(window.location.search);
    if (open) params.set("atlas", "open");
    else params.delete("atlas");
    const query = params.toString();
    window.history.pushState({}, "", query ? `${window.location.pathname}?${query}` : window.location.pathname);
  };

  const openAtlas = () => { setAtlasOpen(true); setAtlasUrlState(true); };
  const closeAtlas = () => { setAtlasOpen(false); setAtlasUrlState(false); };

  const selectTopic = (nextTopic, { replace = false, section = null, concept = null } = {}) => {
    const currentIndex = topic ? topicOrder.indexOf(topic) : -1;
    const nextIndex = nextTopic ? topicOrder.indexOf(nextTopic) : -1;
    setDirection(nextIndex >= currentIndex ? 1 : -1);
    setLocation({ topic: nextTopic, section, concept });
    const params = new URLSearchParams();
    if (nextTopic) {
      params.set("topic", nextTopic);
      if (section) params.set("section", section);
      if (concept) params.set("concept", concept);
    }
    const query = params.toString();
    const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history[replace ? "replaceState" : "pushState"]({}, "", nextUrl);
  };

  const goToConcept = (nextTopic, anchor, conceptId) => {
    setAtlasOpen(false);
    selectTopic(nextTopic, { section: anchor, concept: conceptId });
  };

  useEffect(() => {
    if (!topic || !location.section) return undefined;
    return scrollToAnchor(location.section, reduceMotion ? "auto" : "smooth");
  }, [topic, location.section, reduceMotion]);

  const pageVariants = {
    initial: { opacity: 0, clipPath: "inset(0 0 0 8% round 0 1.5rem 1.5rem 0)", x: direction * 42, rotateY: direction * -3 },
    animate: { opacity: 1, clipPath: "inset(0 0 0 0 round 0)", x: 0, rotateY: 0 },
    exit: { opacity: 0, clipPath: `inset(0 ${direction > 0 ? "8%" : "0"} 0 ${direction > 0 ? "0" : "8%"} round 1.5rem)`, x: direction * -42, rotateY: direction * 3 },
  };

  return (
    <main className="app-shell">
      <GsapEffects />
      <AtlasBackground topic={topic} />
      {topic && <Navigation topic={topic} onHome={() => selectTopic(null)} onAtlas={openAtlas} />}
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        {!topic ? <motion.div key="home" className="page-transition page-transition--home" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .3 }}><TopicLanding onSelect={selectTopic} onAtlas={openAtlas} /></motion.div> : <motion.div key={topic} className={`page-transition chapter-shell chapter-shell--${topic}`} variants={reduceMotion ? undefined : pageVariants} initial={reduceMotion ? false : "initial"} animate={reduceMotion ? undefined : "animate"} exit={reduceMotion ? undefined : "exit"} transition={{ duration: reduceMotion ? 0 : .58, ease: [0.22, 1, 0.36, 1] }}><ChapterAtmosphere topic={topic} /><div className="chapter-shell__content"><ChapterConnections topic={topic} onNavigate={goToConcept} /><Suspense fallback={<div className="atlas-chapter-loading" role="status"><span className="atlas-kicker">LOADING REGION</span><strong>Assembling the mechanism…</strong></div>}>{topic === "dsa" ? <DataStructuresChapter /> : topic === "sdlc" ? <><SdlcChapter /><StudyReview topic="sdlc" /></> : topic === "architecture" ? <><ArchitectureChapter /><StudyReview topic="architecture" /></> : topic === "grc" ? <GrcChapter /> : topic === "cloud" ? <CloudChapter /> : topic === "networking" ? <NetworkingChapter /> : topic === "computer-architecture" ? <ComputerArchitectureChapter /> : topic === "operating-systems" ? <OperatingSystemsChapter /> : <MachineLearningChapter />}</Suspense></div></motion.div>}
      </AnimatePresence>
      <Suspense fallback={null}><KnowledgeAtlas open={atlasOpen} onClose={closeAtlas} onNavigate={goToConcept} /></Suspense>
    </main>
  );
}

export default App;
