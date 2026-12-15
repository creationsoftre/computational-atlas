import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const dsaLinks = [
  { id: "overview", label: "Overview", icon: "01" },
  { id: "big-o-intro", label: "Big O", icon: "02" },
  { id: "structures", label: "Structures", icon: "03" },
  { id: "languages", label: "Languages", icon: "04" },
  { id: "implementations", label: "Code Lab", icon: "05" },
  { id: "search-algorithms", label: "Search", icon: "06" },
  { id: "sort-algorithms", label: "Sorting", icon: "07" },
  { id: "databases", label: "Databases", icon: "08" },
  { id: "dsa-study", label: "Study review", icon: "09" },
];

const sdlcLinks = [
  { id: "sdlc", label: "Overview", icon: "01" },
  { id: "sdlc-methodologies", label: "Methods", icon: "02" },
  { id: "sdlc-phases", label: "Phases", icon: "03" },
  { id: "sdlc-delivery", label: "Delivery", icon: "04" },
  { id: "sdlc-testing", label: "Testing", icon: "05" },
  { id: "sdlc-quality", label: "QA + Deploy", icon: "06" },
  { id: "sdlc-metrics", label: "Metrics", icon: "07" },
  { id: "sdlc-management", label: "Management", icon: "08" },
  { id: "sdlc-design", label: "Design", icon: "09" },
  { id: "sdlc-uml", label: "UML", icon: "10" },
  { id: "sdlc-data-models", label: "DFD / ERD", icon: "11" },
  { id: "sdlc-dfd-erd", label: "Compare", icon: "12" },
  { id: "sdlc-nfr", label: "NFRs", icon: "13" },
  { id: "sdlc-use-cases", label: "Use Cases", icon: "14" },
  { id: "sdlc-mockups", label: "Mockups", icon: "15" },
  { id: "sdlc-prioritization", label: "Prioritization", icon: "16" },
  { id: "sdlc-study", label: "Study review", icon: "17" },
];

const architectureLinks = [
  { id: "architecture", label: "Overview", icon: "01" },
  { id: "architecture-oop", label: "OOP vs. procedural", icon: "02" },
  { id: "architecture-patterns", label: "Patterns", icon: "03" },
  { id: "architecture-ddd", label: "DDD", icon: "04" },
  { id: "architecture-aggregate", label: "Aggregate lab", icon: "05" },
  { id: "architecture-recap", label: "Recap", icon: "06" },
  { id: "architecture-chapter2", label: "Chapter 2", icon: "07" },
  { id: "architecture-decisions", label: "Decisions", icon: "08" },
  { id: "architecture-abstraction", label: "Abstraction", icon: "09" },
  { id: "architecture-refactoring", label: "Refactoring", icon: "10" },
  { id: "architecture-maintenance", label: "Maintenance", icon: "11" },
  { id: "architecture-analysis", label: "UML + ER", icon: "12" },
  { id: "architecture-patterns-analysis", label: "Architecture patterns", icon: "13" },
  { id: "architecture-decisions-analysis", label: "Architecture decisions", icon: "14" },
  { id: "architecture-systems-thinking", label: "Systems thinking", icon: "15" },
  { id: "architecture-implementation", label: "Style selection", icon: "16" },
  { id: "architecture-deployment", label: "Deployment", icon: "17" },
  { id: "architecture-modeling-prototype", label: "Model + prototype", icon: "18" },
  { id: "architecture-study", label: "Study review", icon: "19" },
];

const grcLinks = [
  { id: "grc-overview", label: "Overview", icon: "01" },
  { id: "grc-map", label: "The GRC map", icon: "02" },
  { id: "grc-foundations", label: "Foundations", icon: "03" },
  { id: "grc-risk", label: "Risk", icon: "04" },
  { id: "grc-controls", label: "Controls", icon: "05" },
  { id: "grc-continuity", label: "Continuity", icon: "06" },
  { id: "grc-audit", label: "Audit", icon: "07" },
  { id: "grc-glossary", label: "Glossary", icon: "08" },
];

const cloudLinks = [
  { id: "cloud-overview", label: "Overview", icon: "01" },
  { id: "cloud-map", label: "Cloud lens", icon: "02" },
  { id: "cloud-foundations", label: "Foundations", icon: "03" },
  { id: "cloud-architecture", label: "Architecture", icon: "04" },
  { id: "cloud-networking", label: "Networking", icon: "05" },
  { id: "cloud-load-balancer", label: "Load balancer", icon: "06" },
  { id: "cloud-security", label: "Security", icon: "07" },
  { id: "cloud-operations", label: "Operations", icon: "08" },
  { id: "cloud-business", label: "Business", icon: "09" },
  { id: "cloud-glossary", label: "Glossary", icon: "10" },
];

const networkingLinks = [
  { id: "networking-overview", label: "Overview", icon: "01" },
  { id: "networking-models", label: "Layers", icon: "02" },
  { id: "networking-subnetting", label: "Addressing", icon: "03" },
  { id: "networking-dns", label: "DNS", icon: "04" },
  { id: "networking-http", label: "HTTP journey", icon: "05" },
  { id: "networking-transport", label: "Transport", icon: "06" },
  { id: "networking-proxies", label: "Proxies", icon: "07" },
  { id: "networking-security", label: "Security", icon: "08" },
  { id: "networking-glossary", label: "Glossary", icon: "09" },
];

const computerArchitectureLinks = [
  { id: "computer-architecture-overview", label: "Overview", icon: "01" },
  { id: "computer-architecture-binary", label: "Representation", icon: "02" },
  { id: "computer-architecture-cpu", label: "CPU cycle", icon: "03" },
  { id: "computer-architecture-memory", label: "Memory", icon: "04" },
  { id: "computer-architecture-compilation", label: "Compilation", icon: "05" },
  { id: "computer-architecture-glossary", label: "Glossary", icon: "06" },
];

const operatingSystemsLinks = [
  { id: "operating-systems-overview", label: "Overview", icon: "01" },
  { id: "operating-systems-processes", label: "Processes", icon: "02" },
  { id: "operating-systems-scheduling", label: "Scheduling", icon: "03" },
  { id: "operating-systems-concurrency", label: "Concurrency", icon: "04" },
  { id: "operating-systems-memory", label: "Memory", icon: "05" },
  { id: "operating-systems-kernel", label: "Kernel + files", icon: "06" },
  { id: "operating-systems-glossary", label: "Glossary", icon: "07" },
];

const mlLinks = [
  { id: "ml-overview", label: "Overview", icon: "01" },
  { id: "ml-map", label: "Machine learning lens", icon: "02" },
  { id: "ml-foundations", label: "Artificial intelligence", icon: "03" },
  { id: "ml-generative", label: "Generative AI", icon: "04" },
  { id: "ml-learning", label: "How models learn", icon: "05" },
  { id: "ml-data", label: "Data flow", icon: "06" },
  { id: "ml-preprocessing", label: "Preprocessing", icon: "07" },
  { id: "ml-models", label: "Models + metrics", icon: "08" },
  { id: "ml-case-studies", label: "Industry alignment", icon: "09" },
  { id: "ml-validation", label: "Validation", icon: "10" },
  { id: "ml-communication", label: "Communication", icon: "11" },
  { id: "ml-responsible", label: "Responsible use", icon: "12" },
  { id: "ml-glossary", label: "Glossary", icon: "13" },
];

const menuVariants = {
  closed: { transition: { staggerChildren: 0.035, staggerDirection: -1 } },
  open: { transition: { delayChildren: 0.04, staggerChildren: 0.055 } },
};

const itemVariants = {
  closed: { opacity: 0, y: 14, scale: 0.75, filter: "blur(4px)" },
  open: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { type: "spring", stiffness: 480, damping: 28 } },
};

function Navigation({ topic, onHome, onAtlas }) {
  const links = topic === "sdlc" ? sdlcLinks : topic === "architecture" ? architectureLinks : topic === "grc" ? grcLinks : topic === "cloud" ? cloudLinks : topic === "networking" ? networkingLinks : topic === "computer-architecture" ? computerArchitectureLinks : topic === "operating-systems" ? operatingSystemsLinks : topic === "ml" ? mlLinks : dsaLinks;
  const [active, setActive] = useState(links[0].id);
  const [open, setOpen] = useState(false);
  const navigationRef = useRef(null);

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let current = links[0].id;
      links.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      });
      setActive(current);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [links]);

  useEffect(() => {
    const dismiss = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.type === "pointerdown" && navigationRef.current && !navigationRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  const current = links.find((link) => link.id === active) || links[0];

  return (
    <motion.nav className="fab-nav" ref={navigationRef} aria-label="Page sections" initial={false} animate={open ? "open" : "closed"}>
      <AnimatePresence>
        {open && (
          <motion.div className="fab-nav__menu" id="section-navigation" variants={menuVariants} initial="closed" animate="open" exit="closed">
            {links.map((link) => (
              <motion.a className={active === link.id ? "active" : ""} variants={itemVariants} href={`#${link.id}`} onClick={() => { setActive(link.id); setOpen(false); }} key={link.id} aria-current={active === link.id ? "location" : undefined}>
                <motion.span className="fab-nav__label" initial={false}>{link.label}{active === link.id && <i>Now</i>}</motion.span>
                <span className="fab-nav__action">{link.icon}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button className="fab-nav__home" data-gsap-button type="button" onClick={onHome} aria-label="Return to topic selection">Atlas</button>
      <button className="fab-nav__map" data-gsap-button type="button" onClick={onAtlas} aria-label="Open Knowledge Atlas"><span>⌘ K</span>Map</button>
      <div className="fab-nav__current" aria-hidden="true"><span>{current.icon}</span>{current.label}</div>
      <motion.button className="fab-nav__button" data-gsap-button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="section-navigation" aria-label={open ? "Close section navigation" : `Open section navigation. Current section: ${current.label}`} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.92 }} transition={{ type: "spring", stiffness: 500, damping: 28 }}>
        <motion.span className="fab-nav__ring" animate={{ scale: open ? 1.16 : 1, opacity: open ? 0 : .45 }} transition={{ duration: .3 }} />
        <motion.i animate={{ rotate: open ? 45 : 0 }} transition={{ type: "spring", stiffness: 520, damping: 28 }} />
        <motion.i animate={{ rotate: open ? -45 : 90 }} transition={{ type: "spring", stiffness: 520, damping: 28 }} />
      </motion.button>
    </motion.nav>
  );
}

export default Navigation;
