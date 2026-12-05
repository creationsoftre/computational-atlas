import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { gsap } from "gsap";

const contexts = {
  home: {
    id: "home",
    label: "ATLAS / ORIENTATION",
    accent: "#f18a3d",
    secondary: "#42d9c8",
    grid: "atlas",
    traces: [
      { id: "home-a", d: "M70 190 H320 C390 190 410 110 490 110 H720" },
      { id: "home-b", d: "M150 790 H390 C470 790 480 690 570 690 H910 C1010 690 1030 780 1170 780 H1500" },
      { id: "home-c", d: "M920 120 H1120 C1200 120 1230 210 1320 210 H1530" },
      { id: "home-d", d: "M1020 470 H1170 L1250 390 H1510" },
    ],
    nodes: [[70, 190], [320, 190], [490, 110], [720, 110], [390, 790], [570, 690], [910, 690], [1170, 780], [1320, 210], [1250, 390]],
    signals: [
      { trace: "home-a", start: [70, 190], tone: "orange", duration: 4.8 },
      { trace: "home-b", start: [150, 790], tone: "teal", duration: 6.7, delay: 1.3 },
      { trace: "home-c", start: [920, 120], tone: "teal", duration: 5.5, delay: 2.1 },
    ],
  },
  "data-structures": {
    id: "data-structures",
    label: "STRUCTURE / MEMORY",
    accent: "#f18a3d",
    secondary: "#42d9c8",
    grid: "memory",
    traces: [
      { id: "memory-a", d: "M120 500 H340 C420 500 430 310 540 310 H780" },
      { id: "memory-b", d: "M340 500 C440 500 440 690 560 690 H780" },
      { id: "memory-c", d: "M780 310 H1060 C1160 310 1160 210 1300 210" },
      { id: "memory-d", d: "M780 690 H1050 C1160 690 1190 800 1370 800" },
      { id: "memory-e", d: "M1120 310 V690" },
    ],
    nodes: [[120, 500], [340, 500], [540, 310], [540, 690], [780, 310], [780, 690], [1060, 310], [1060, 690], [1300, 210], [1370, 800]],
    signals: [
      { trace: "memory-a", start: [120, 500], tone: "orange", duration: 4.2 },
      { trace: "memory-c", start: [780, 310], tone: "teal", duration: 4.8, delay: 1 },
      { trace: "memory-d", start: [780, 690], tone: "orange", duration: 5.6, delay: 2.2 },
    ],
  },
  algorithms: {
    id: "algorithms",
    label: "EXECUTION / TRACE",
    accent: "#42d9c8",
    secondary: "#f18a3d",
    grid: "trace",
    traces: [
      { id: "trace-a", d: "M90 770 C250 770 220 180 390 180 S550 770 730 770 S900 180 1080 180 S1240 770 1510 770" },
      { id: "trace-b", d: "M120 270 H310 L410 370 H590 L700 260 H900 L1010 370 H1200 L1320 250 H1510" },
      { id: "trace-c", d: "M110 540 H280 L350 470 H540 L620 540 H840 L930 450 H1140 L1210 540 H1490" },
    ],
    nodes: [[90, 770], [390, 180], [730, 770], [1080, 180], [1510, 770], [310, 270], [700, 260], [1010, 370], [1320, 250]],
    signals: [
      { trace: "trace-a", start: [90, 770], tone: "teal", duration: 7.4 },
      { trace: "trace-b", start: [120, 270], tone: "orange", duration: 5.4, delay: 1.2 },
      { trace: "trace-c", start: [110, 540], tone: "teal", duration: 6, delay: 2.4 },
    ],
  },
  architecture: {
    id: "architecture",
    label: "SYSTEM / BOUNDARIES",
    accent: "#b89af7",
    secondary: "#42d9c8",
    grid: "layers",
    traces: [
      { id: "layer-a", d: "M180 210 H520 V390 H180 Z" },
      { id: "layer-b", d: "M620 150 H1090 V310 H620 Z" },
      { id: "layer-c", d: "M620 500 H1090 V720 H620 Z" },
      { id: "layer-d", d: "M1190 270 H1450 V610 H1190 Z" },
      { id: "layer-e", d: "M520 300 H620 M1090 230 H1190 M1090 600 H1190" },
    ],
    nodes: [[180, 210], [520, 390], [620, 150], [1090, 310], [620, 500], [1090, 720], [1190, 270], [1450, 610]],
    signals: [
      { trace: "layer-e", start: [520, 300], tone: "teal", duration: 3.6 },
      { trace: "layer-b", start: [620, 150], tone: "orange", duration: 5.2, delay: .8 },
      { trace: "layer-d", start: [1190, 270], tone: "teal", duration: 4.9, delay: 1.8 },
    ],
  },
  networking: {
    id: "networking",
    label: "PACKETS / REACHABILITY",
    accent: "#42d9c8",
    secondary: "#f18a3d",
    grid: "network",
    traces: [
      { id: "network-a", d: "M170 500 L430 220 L790 500 L1120 220 L1450 500" },
      { id: "network-b", d: "M170 500 L430 780 L790 500 L1120 780 L1450 500" },
      { id: "network-c", d: "M430 220 L430 780 M1120 220 L1120 780" },
      { id: "network-d", d: "M170 500 H1450" },
    ],
    nodes: [[170, 500], [430, 220], [430, 780], [790, 500], [1120, 220], [1120, 780], [1450, 500]],
    signals: [
      { trace: "network-a", start: [170, 500], tone: "teal", duration: 5.2 },
      { trace: "network-b", start: [170, 500], tone: "orange", duration: 6.2, delay: 1.4 },
      { trace: "network-d", start: [170, 500], tone: "teal", duration: 7.6, delay: 2.8 },
    ],
  },
  databases: {
    id: "databases",
    label: "INDEX / STORAGE",
    accent: "#f18a3d",
    secondary: "#b89af7",
    grid: "storage",
    traces: [
      { id: "storage-a", d: "M180 220 H520 V340 H180 Z" },
      { id: "storage-b", d: "M180 400 H520 V520 H180 Z" },
      { id: "storage-c", d: "M180 580 H520 V700 H180 Z" },
      { id: "storage-d", d: "M790 220 H1450" },
      { id: "storage-e", d: "M790 460 H1450" },
      { id: "storage-f", d: "M790 700 H1450" },
      { id: "storage-g", d: "M520 280 H790 M520 460 H790 M520 640 H790" },
    ],
    nodes: [[180, 220], [520, 340], [180, 400], [520, 520], [180, 580], [520, 700], [790, 220], [1450, 220], [790, 460], [1450, 460], [790, 700], [1450, 700]],
    signals: [
      { trace: "storage-g", start: [520, 280], tone: "orange", duration: 3.8 },
      { trace: "storage-d", start: [790, 220], tone: "teal", duration: 5.4, delay: 1.1 },
      { trace: "storage-e", start: [790, 460], tone: "orange", duration: 6.4, delay: 2.5 },
    ],
  },
  "computer-architecture": {
    id: "computer-architecture",
    label: "PROCESSOR / MEMORY",
    accent: "#f18a3d",
    secondary: "#b89af7",
    grid: "memory",
    traces: [
      { id: "cpu-a", d: "M150 240 H420 V420 H700" },
      { id: "cpu-b", d: "M700 420 H980 V220 H1390" },
      { id: "cpu-c", d: "M700 420 V760 H1180 V650 H1450" },
      { id: "cpu-d", d: "M420 240 V760 H700" },
    ],
    nodes: [[150, 240], [420, 240], [420, 760], [700, 420], [980, 220], [1180, 650], [1390, 220], [1450, 650]],
    signals: [
      { trace: "cpu-a", start: [150, 240], tone: "orange", duration: 4.8 },
      { trace: "cpu-b", start: [700, 420], tone: "violet", duration: 5.6, delay: 1.1 },
      { trace: "cpu-c", start: [700, 420], tone: "teal", duration: 6.2, delay: 2.3 },
    ],
  },
  "operating-systems": {
    id: "operating-systems",
    label: "SCHEDULING / STATE",
    accent: "#b89af7",
    secondary: "#42d9c8",
    grid: "trace",
    traces: [
      { id: "os-a", d: "M110 220 H420 V460 H710 V220 H1010 V700 H1450" },
      { id: "os-b", d: "M110 700 H330 V460 H620 V820 H920 V520 H1450" },
      { id: "os-c", d: "M710 220 V820" },
      { id: "os-d", d: "M1010 220 V700" },
    ],
    nodes: [[110, 220], [420, 220], [420, 460], [710, 460], [710, 220], [1010, 220], [1010, 700], [1450, 700]],
    signals: [
      { trace: "os-a", start: [110, 220], tone: "violet", duration: 5.8 },
      { trace: "os-b", start: [110, 700], tone: "teal", duration: 6.4, delay: 1.2 },
      { trace: "os-c", start: [710, 220], tone: "orange", duration: 4.2, delay: 2.4 },
    ],
  },
  cloud: {
    id: "cloud",
    label: "DISTRIBUTED / ELASTIC",
    accent: "#42d9c8",
    secondary: "#f18a3d",
    grid: "distributed",
    traces: [
      { id: "cloud-a", d: "M150 520 L400 290 L690 390 L940 180 L1240 300 L1480 160" },
      { id: "cloud-b", d: "M150 520 L390 690 L690 610 L940 800 L1240 690 L1480 840" },
      { id: "cloud-c", d: "M400 290 L390 690 M690 390 L690 610 M1240 300 L1240 690" },
      { id: "cloud-d", d: "M690 390 L940 800 M940 180 L1240 690" },
    ],
    nodes: [[150, 520], [400, 290], [390, 690], [690, 390], [690, 610], [940, 180], [940, 800], [1240, 300], [1240, 690], [1480, 160], [1480, 840]],
    signals: [
      { trace: "cloud-a", start: [150, 520], tone: "teal", duration: 6.2 },
      { trace: "cloud-b", start: [150, 520], tone: "orange", duration: 7.3, delay: 1.7 },
      { trace: "cloud-d", start: [690, 390], tone: "teal", duration: 5.8, delay: 3 },
    ],
  },
  security: {
    id: "security",
    label: "TRUST / EVIDENCE",
    accent: "#c49cff",
    secondary: "#42d9c8",
    grid: "trust",
    traces: [
      { id: "trust-a", d: "M170 210 H620 V790 H170 Z" },
      { id: "trust-b", d: "M790 210 H1430 V790 H790 Z" },
      { id: "trust-c", d: "M620 500 H790" },
      { id: "trust-d", d: "M930 340 H1260 V660 H930 Z" },
      { id: "trust-e", d: "M330 380 H470 M330 500 H470 M330 620 H470" },
    ],
    nodes: [[170, 210], [620, 790], [790, 210], [1430, 790], [620, 500], [790, 500], [930, 340], [1260, 660]],
    signals: [
      { trace: "trust-c", start: [620, 500], tone: "teal", duration: 2.8 },
      { trace: "trust-d", start: [930, 340], tone: "orange", duration: 4.6, delay: 1.2 },
      { trace: "trust-e", start: [330, 380], tone: "teal", duration: 3.5, delay: 2.4 },
    ],
  },
  "machine-learning": {
    id: "machine-learning",
    label: "DATA / TRANSFORMATION",
    accent: "#ef9bc9",
    secondary: "#42d9c8",
    grid: "matrix",
    traces: [
      { id: "matrix-a", d: "M120 220 H360 M120 340 H360 M120 460 H360 M120 580 H360 M120 700 H360" },
      { id: "matrix-b", d: "M520 180 C650 180 650 340 790 340 S930 500 1070 500 S1210 660 1480 660" },
      { id: "matrix-c", d: "M520 700 C650 700 650 540 790 540 S930 380 1070 380 S1210 220 1480 220" },
      { id: "matrix-d", d: "M520 180 V700 M790 340 V540 M1070 380 V500 M1480 220 V660" },
    ],
    nodes: [[120, 220], [120, 340], [120, 460], [120, 580], [120, 700], [520, 180], [520, 700], [790, 340], [790, 540], [1070, 380], [1070, 500], [1480, 220], [1480, 660]],
    signals: [
      { trace: "matrix-b", start: [520, 180], tone: "teal", duration: 6.5 },
      { trace: "matrix-c", start: [520, 700], tone: "orange", duration: 6.8, delay: 1.6 },
      { trace: "matrix-a", start: [120, 220], tone: "teal", duration: 4.6, delay: 2.5 },
    ],
  },
};

const topicContext = {
  dsa: "data-structures",
  sdlc: "algorithms",
  architecture: "architecture",
  grc: "security",
  cloud: "cloud",
  ml: "machine-learning",
  "computer-architecture": "computer-architecture",
  "operating-systems": "operating-systems",
};

const sectionContext = {
  "big-o-intro": "algorithms",
  "search-algorithms": "algorithms",
  "sort-algorithms": "algorithms",
  databases: "databases",
  "cloud-networking": "networking",
  "cloud-security": "security",
  "cloud-foundations": "cloud",
  "cloud-architecture": "cloud",
  "cloud-operations": "cloud",
  "ml-preprocessing": "machine-learning",
  "ml-models": "machine-learning",
  "ml-data": "machine-learning",
  "networking-overview": "networking",
  "networking-models": "networking",
  "networking-subnetting": "networking",
  "networking-dns": "networking",
  "networking-http": "networking",
  "networking-transport": "networking",
  "networking-proxies": "networking",
  "networking-security": "security",
  "computer-architecture-overview": "computer-architecture",
  "computer-architecture-binary": "computer-architecture",
  "computer-architecture-cpu": "computer-architecture",
  "computer-architecture-memory": "computer-architecture",
  "computer-architecture-compilation": "computer-architecture",
  "operating-systems-overview": "operating-systems",
  "operating-systems-processes": "operating-systems",
  "operating-systems-scheduling": "operating-systems",
  "operating-systems-concurrency": "operating-systems",
  "operating-systems-memory": "operating-systems",
  "operating-systems-kernel": "operating-systems",
};

function initialContextForTopic(topic) {
  return topicContext[topic] ?? "home";
}

function GridGeometry({ kind }) {
  const gridLines = Array.from({ length: 17 }, (_, index) => index * 100);

  return (
    <g className={`atlas-background__grid atlas-background__grid--${kind}`} aria-hidden="true">
      {gridLines.map((position) => <path d={`M${position} 0V1000`} key={`v-${position}`} />)}
      {gridLines.map((position) => <path d={`M0 ${position}H1600`} key={`h-${position}`} />)}
      {kind === "memory" && Array.from({ length: 8 }, (_, index) => <rect x={120 + index * 170} y="150" width="125" height="700" key={`memory-${index}`} />)}
      {kind === "trace" && Array.from({ length: 6 }, (_, index) => <path d={`M0 ${150 + index * 145} H1600`} key={`trace-${index}`} />)}
      {kind === "layers" && [
        [140, 160, 430, 230], [590, 120, 600, 260], [590, 570, 600, 260], [1220, 220, 260, 560],
      ].map(([x, y, width, height]) => <rect x={x} y={y} width={width} height={height} key={`${x}-${y}`} />)}
      {kind === "network" && [220, 520, 820].map((radius) => <circle cx="800" cy="500" r={radius} key={radius} />)}
      {kind === "storage" && Array.from({ length: 7 }, (_, index) => <path d={`M140 ${170 + index * 105} H1460`} key={`storage-${index}`} />)}
      {kind === "distributed" && [
        "M120 780 L420 560 L720 780 L1020 560 L1320 780",
        "M250 880 L550 660 L850 880 L1150 660 L1450 880",
        "M250 120 L550 340 L850 120 L1150 340 L1450 120",
      ].map((d) => <path d={d} key={d} />)}
      {kind === "trust" && [
        [120, 130, 560, 740], [740, 130, 720, 740], [900, 290, 390, 420],
      ].map(([x, y, width, height]) => <rect x={x} y={y} width={width} height={height} key={`${x}-${y}`} />)}
      {kind === "matrix" && Array.from({ length: 9 }, (_, index) => <path d={`M${80 + index * 180} 120 V880`} key={`matrix-v-${index}`} />)}
    </g>
  );
}

function Geometry({ config, effectsEnabled }) {
  const svgRef = useRef(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg || !effectsEnabled) return undefined;

    let removeVisibilityListener = () => {};
    const gsapContext = gsap.context(() => {
      const tweens = [];
      const pathById = new Map(Array.from(svg.querySelectorAll("[data-atlas-trace]")).map((path) => [path.dataset.atlasTrace, path]));

      svg.querySelectorAll("[data-atlas-trace]").forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: `${Math.max(20, length * .16)} ${Math.max(18, length * .05)}`, strokeDashoffset: length * .16 });
        tweens.push(gsap.to(path, { strokeDashoffset: -length, duration: 5.5, repeat: -1, ease: "none" }));
      });

      svg.querySelectorAll("[data-atlas-signal]").forEach((signal) => {
        const path = pathById.get(signal.dataset.atlasTrace);
        if (!path) return;
        const length = path.getTotalLength();
        const progress = { value: 0 };
        const updatePosition = () => {
          const point = path.getPointAtLength(progress.value * length);
          signal.setAttribute("cx", point.x);
          signal.setAttribute("cy", point.y);
        };
        updatePosition();
        tweens.push(gsap.to(progress, {
          value: 1,
          duration: Number(signal.dataset.duration) || 5,
          delay: Number(signal.dataset.delay) || 0,
          repeat: -1,
          repeatDelay: .5,
          ease: "none",
          onUpdate: updatePosition,
        }));
      });

      svg.querySelectorAll("[data-atlas-node]").forEach((node, index) => {
        tweens.push(gsap.to(node, { opacity: .34, duration: 1.8 + (index % 3) * .4, repeat: -1, yoyo: true, delay: index * .08, ease: "sine.inOut" }));
      });

      const syncVisibility = () => tweens.forEach((tween) => tween.paused(document.hidden));
      document.addEventListener("visibilitychange", syncVisibility);
      syncVisibility();
      removeVisibilityListener = () => document.removeEventListener("visibilitychange", syncVisibility);
    }, svg);

    return () => {
      removeVisibilityListener();
      gsapContext.revert();
    };
  }, [config.id, effectsEnabled]);

  return (
    <motion.g
      ref={svgRef}
      className="atlas-background__geometry"
      initial={effectsEnabled ? { opacity: 0, scale: .94, rotate: -1 } : false}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={effectsEnabled ? { opacity: 0, scale: 1.04, rotate: 1 } : undefined}
      transition={{ duration: effectsEnabled ? .7 : 0, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "800px 500px" }}
    >
      <GridGeometry kind={config.grid} />
      <g className="atlas-background__traces">
        {config.traces.map((trace) => <path d={trace.d} data-atlas-trace={trace.id} key={trace.id} />)}
      </g>
      <g className="atlas-background__nodes">
        {config.nodes.map(([x, y], index) => <g data-atlas-node="true" key={`${x}-${y}`}><circle cx={x} cy={y} r={index % 3 === 0 ? 7 : 4} /><circle className="atlas-background__node-core" cx={x} cy={y} r="1.8" /></g>)}
      </g>
      <g className="atlas-background__signals">
        {config.signals.map((signal, index) => <circle className={`atlas-background__signal atlas-background__signal--${signal.tone}`} cx={signal.start[0]} cy={signal.start[1]} data-atlas-signal="true" data-atlas-trace={signal.trace} data-delay={signal.delay ?? 0} data-duration={signal.duration} r={index === 0 ? 5 : 3.5} key={`${signal.trace}-${index}`} />)}
      </g>
    </motion.g>
  );
}

function AtlasBackground({ topic }) {
  const rootRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [motionEnabled, setMotionEnabled] = useState(() => {
    try {
      return window.localStorage.getItem("computational-atlas-motion") !== "off";
    } catch {
      return true;
    }
  });
  const [contextKey, setContextKey] = useState(() => initialContextForTopic(topic));
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: .7 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: .7 });
  const farX = useTransform(springX, [-1, 1], [-14, 14]);
  const farY = useTransform(springY, [-1, 1], [-10, 10]);
  const nearX = useTransform(springX, [-1, 1], [-28, 28]);
  const nearY = useTransform(springY, [-1, 1], [-18, 18]);
  const effectsEnabled = motionEnabled && !reduceMotion;
  const config = contexts[contextKey] ?? contexts.home;
  const themeStyle = useMemo(() => ({ "--atlas-bg-accent": config.accent, "--atlas-bg-secondary": config.secondary }), [config]);

  useEffect(() => {
    const baseContext = initialContextForTopic(topic);
    let observer;
    const attachObserver = () => {
      const elements = Object.keys(sectionContext).map((id) => document.getElementById(id)).filter(Boolean);
      if (!elements.length) return;
      const visible = new Map();
      const update = () => {
        const marker = window.innerHeight * .34;
        const current = elements
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.top <= marker && rect.bottom >= marker;
          })
          .sort((a, b) => Math.abs(a.getBoundingClientRect().top - marker) - Math.abs(b.getBoundingClientRect().top - marker))[0];
        setContextKey(current ? sectionContext[current.id] : baseContext);
      };
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        update();
      }, { threshold: [0, .2, .5, .8, 1] });
      elements.forEach((element) => observer.observe(element));
      update();
    };

    const frame = window.requestAnimationFrame(() => {
      setContextKey(baseContext);
      if (topic) attachObserver();
    });
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [topic]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const syncVisibility = () => { root.dataset.hidden = document.hidden ? "true" : "false"; };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!effectsEnabled || !finePointer) {
      pointerX.set(0);
      pointerY.set(0);
      return undefined;
    }
    const handlePointerMove = (event) => {
      pointerX.set((event.clientX / window.innerWidth - .5) * 2);
      pointerY.set((event.clientY / window.innerHeight - .5) * 2);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [effectsEnabled, pointerX, pointerY]);

  const toggleMotion = () => {
    setMotionEnabled((current) => {
      const next = !current;
      try { window.localStorage.setItem("computational-atlas-motion", next ? "on" : "off"); } catch { /* Storage can be unavailable in private browsing. */ }
      return next;
    });
  };

  return (
    <div className="atlas-background" ref={rootRef} data-motion={effectsEnabled ? "on" : "off"} style={themeStyle} aria-label="Ambient computational atlas background">
      <div className="atlas-background__wash" aria-hidden="true" />
      <motion.div className="atlas-background__halo atlas-background__halo--far" style={{ x: farX, y: farY }} aria-hidden="true" />
      <motion.div className="atlas-background__halo atlas-background__halo--near" style={{ x: nearX, y: nearY }} aria-hidden="true" />
      <div className="atlas-background__crt" aria-hidden="true" />
      <div className="atlas-background__grain" aria-hidden="true" />
      <motion.div className="atlas-background__figure atlas-background__figure--far" style={{ x: farX, y: farY }} aria-hidden="true">
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="atlas-background-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <AnimatePresence initial={false} mode="sync">
            <Geometry config={config} effectsEnabled={effectsEnabled} key={config.id} />
          </AnimatePresence>
        </svg>
      </motion.div>
      <div className="atlas-background__edge atlas-background__edge--left" aria-hidden="true" />
      <div className="atlas-background__edge atlas-background__edge--right" aria-hidden="true" />
      <button className="atlas-background__toggle" type="button" onClick={toggleMotion} aria-pressed={effectsEnabled} disabled={Boolean(reduceMotion)} title={reduceMotion ? "Ambient motion is disabled by your reduced-motion preference" : "Toggle ambient computational motion"}>
        <span className="atlas-background__toggle-dot" />
        {reduceMotion ? "MOTION / SYSTEM OFF" : effectsEnabled ? "MOTION / ON" : "MOTION / OFF"}
      </button>
    </div>
  );
}

export default AtlasBackground;
