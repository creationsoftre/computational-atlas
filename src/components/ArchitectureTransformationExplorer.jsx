import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";

const architectures = [
  {
    id: "monolith",
    name: "Monolith",
    family: "One deployable",
    summary: "One application owns the request flow, business rules, and data access in a single deployable unit.",
    fit: "A small team or early product where local calls, simple testing, and fast delivery matter most.",
    tradeoff: "The boundary is easy to cross, so unrelated changes can become coupled and releases grow riskier.",
    boundary: "Deployment boundary",
    nodes: [
      { id: "client", label: "Client", x: 12, y: 50, kind: "edge" },
      { id: "app", label: "Application", x: 50, y: 50, kind: "core" },
      { id: "data", label: "Database", x: 88, y: 50, kind: "data" },
    ],
    links: [["client", "app"], ["app", "data"]],
    signals: ["Local calls", "Shared release", "Shared data"],
  },
  {
    id: "modular",
    name: "Modular monolith",
    family: "Many boundaries / one deployable",
    summary: "The application stays one deployable, but modules own focused responsibilities behind explicit contracts.",
    fit: "A growing product that needs clearer ownership without paying the operational cost of distribution yet.",
    tradeoff: "The boundaries are social and code-level unless the team enforces them with tests and tooling.",
    boundary: "Module contracts",
    nodes: [
      { id: "client", label: "Client", x: 10, y: 50, kind: "edge" },
      { id: "orders", label: "Orders", x: 38, y: 26, kind: "module" },
      { id: "catalog", label: "Catalog", x: 38, y: 74, kind: "module" },
      { id: "data", label: "Database", x: 88, y: 50, kind: "data" },
    ],
    links: [["client", "orders"], ["client", "catalog"], ["orders", "data"], ["catalog", "data"]],
    signals: ["Module API", "One release", "Shared runtime"],
  },
  {
    id: "microservices",
    name: "Microservices",
    family: "Independent deployables",
    summary: "Focused services own their contracts, runtime, and often their data, communicating across the network.",
    fit: "Domains that need independent scaling or deployment and teams that can support the operational surface area.",
    tradeoff: "Network failure, observability, data consistency, and versioned contracts become first-class concerns.",
    boundary: "Service + data ownership",
    nodes: [
      { id: "client", label: "Client", x: 9, y: 50, kind: "edge" },
      { id: "gateway", label: "Gateway", x: 30, y: 50, kind: "module" },
      { id: "orders", label: "Orders", x: 60, y: 24, kind: "service" },
      { id: "catalog", label: "Catalog", x: 60, y: 76, kind: "service" },
      { id: "orders-db", label: "Orders DB", x: 91, y: 24, kind: "data" },
      { id: "catalog-db", label: "Catalog DB", x: 91, y: 76, kind: "data" },
    ],
    links: [["client", "gateway"], ["gateway", "orders"], ["gateway", "catalog"], ["orders", "orders-db"], ["catalog", "catalog-db"]],
    signals: ["Network call", "Independent deploy", "Owned data"],
  },
  {
    id: "event-driven",
    name: "Event-driven",
    family: "Asynchronous flow",
    summary: "Producers publish facts to a broker; independent consumers react without a direct call chain.",
    fit: "Workflows, integration, analytics, and bursty work where decoupled timing creates resilience or scale.",
    tradeoff: "The system is harder to trace; duplicate, delayed, or out-of-order events need deliberate handling.",
    boundary: "Event contract",
    nodes: [
      { id: "client", label: "Client", x: 10, y: 50, kind: "edge" },
      { id: "producer", label: "Producer", x: 32, y: 50, kind: "module" },
      { id: "broker", label: "Event bus", x: 57, y: 50, kind: "broker" },
      { id: "orders", label: "Orders", x: 84, y: 26, kind: "service" },
      { id: "analytics", label: "Analytics", x: 84, y: 74, kind: "service" },
    ],
    links: [["client", "producer"], ["producer", "broker"], ["broker", "orders"], ["broker", "analytics"]],
    signals: ["Publish fact", "Replayable log", "Async consumers"],
  },
];

const transitionNotes = [
  ["Monolith", "Make the existing responsibilities visible before splitting anything."],
  ["Modular monolith", "Enforce contracts and ownership while keeping local calls and one release."],
  ["Microservices", "Extract a boundary only when independent scaling, deployment, or ownership pays for the cost."],
  ["Event-driven", "Move time-sensitive or fan-out work behind explicit event contracts."],
];

function ArchitectureTransformationExplorer() {
  const [selectedId, setSelectedId] = useState("modular");
  const [step, setStep] = useState(1);
  const scope = useRef(null);
  const reduceMotion = useReducedMotion();
  const selected = architectures.find((item) => item.id === selectedId) || architectures[1];

  useLayoutEffect(() => {
    if (reduceMotion) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(".architecture-transformer__signal", { strokeDashoffset: 30 }, { strokeDashoffset: 0, duration: 1.4, ease: "none", repeat: -1, stagger: 0.18 });
      gsap.to(".architecture-transformer__pulse", { opacity: 0.35, scale: 1.2, transformOrigin: "center", duration: 1.1, repeat: -1, yoyo: true, stagger: 0.16 });
    }, scope);
    return () => context.revert();
  }, [reduceMotion, selectedId]);

  return (
    <section className="architecture-transformer" ref={scope} aria-labelledby="architecture-transformation-title">
      <div className="architecture-transformer__header">
        <div>
          <p className="section-label">Architecture transformation / decision lab</p>
          <h2 id="architecture-transformation-title">Change the boundary when the pressure is real.</h2>
          <p className="architecture-chapter__description">Architecture is a sequence of trade-offs, not a maturity ladder. Compare the shape of a system, then ask which boundary actually earns its complexity.</p>
        </div>
        <div className="architecture-transformer__progress" aria-label={`Transformation stage ${step + 1} of ${transitionNotes.length}`}>
          <span>STAGE {String(step + 1).padStart(2, "0")} / 04</span>
          <strong>{transitionNotes[step][0]}</strong>
          <p>{transitionNotes[step][1]}</p>
        </div>
      </div>

      <div className="architecture-transformer__controls" role="tablist" aria-label="Architecture shapes">
        {architectures.map((item, index) => <button key={item.id} type="button" role="tab" aria-selected={selected.id === item.id} className={selected.id === item.id ? "active" : ""} onClick={() => { setSelectedId(item.id); setStep(index); }}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.name}</strong><small>{item.family}</small></button>)}
      </div>

      <div className="architecture-transformer__body">
        <div className="architecture-transformer__diagram" aria-label={`${selected.name} architecture diagram`}>
          <svg viewBox="0 0 100 100" role="img" aria-labelledby="architecture-transformer-diagram-title">
            <title id="architecture-transformer-diagram-title">{selected.name} system boundaries</title>
            <defs><linearGradient id="architectureSignal" x1="0" x2="1"><stop offset="0" stopColor="var(--atlas-orange)" /><stop offset="1" stopColor="var(--atlas-teal)" /></linearGradient></defs>
            {selected.links.map(([fromId, toId]) => {
              const from = selected.nodes.find((node) => node.id === fromId);
              const to = selected.nodes.find((node) => node.id === toId);
              return <line key={`${fromId}-${toId}`} className="architecture-transformer__signal" x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="url(#architectureSignal)" strokeWidth="0.7" strokeDasharray="3 2" />;
            })}
            {selected.nodes.map((node) => <g key={node.id} className={`architecture-transformer__node architecture-transformer__node--${node.kind}`} transform={`translate(${node.x} ${node.y})`}><circle className="architecture-transformer__pulse" r={node.kind === "core" || node.kind === "broker" ? 5.5 : 4} /><circle r={node.kind === "core" || node.kind === "broker" ? 4 : 3} /><text y="8" textAnchor="middle">{node.label}</text></g>)}
          </svg>
          <div className="architecture-transformer__legend"><span><i className="architecture-transformer__legend-dot architecture-transformer__legend-dot--boundary" />Boundary: {selected.boundary}</span><span><i className="architecture-transformer__legend-dot architecture-transformer__legend-dot--signal" />Data / control flow</span></div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div className="architecture-transformer__detail" key={selected.id} initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.24 }}>
            <span className="architecture-kicker">{selected.family}</span>
            <h3>{selected.name}</h3>
            <p>{selected.summary}</p>
            <dl><div><dt>Good fit</dt><dd>{selected.fit}</dd></div><div><dt>Trade-off</dt><dd>{selected.tradeoff}</dd></div></dl>
            <div className="architecture-transformer__signals"><span>What changes at this boundary</span>{selected.signals.map((signal) => <strong key={signal}>{signal}</strong>)}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="architecture-transformer__scrubber"><label htmlFor="architecture-transformer-step">Transformation path</label><input id="architecture-transformer-step" type="range" min="0" max="3" step="1" value={step} onChange={(event) => { const next = Number(event.target.value); setStep(next); setSelectedId(architectures[next].id); }} /><div><span>Visible responsibility</span><strong>{transitionNotes[step][0]} → {transitionNotes[Math.min(step + 1, 3)][0]}</strong></div></div>
      <p className="architecture-note"><strong>Design cue:</strong> A distributed system is not automatically more advanced. Name the pressure, make ownership explicit, and only add a boundary when the team can observe and operate it.</p>
    </section>
  );
}

export default ArchitectureTransformationExplorer;
