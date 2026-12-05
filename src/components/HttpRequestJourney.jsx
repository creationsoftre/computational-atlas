import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { gsap } from "gsap";

const stages = [
  { id: "browser", number: "01", label: "Browser", short: "Request", detail: "The browser builds a request from a URL, method, headers, cookies, and body. A cached response or an existing connection may shorten the journey.", concepts: ["HTTP", "CORS"] },
  { id: "dns", number: "02", label: "DNS", short: "Resolve", detail: "The client resolves a hostname to an address. Resolver caches, authoritative servers, record type, and TTL influence the path.", concepts: ["DNS", "Caching"] },
  { id: "connection", number: "03", label: "Transport", short: "Connect", detail: "A connection carries bytes across networks. TCP provides an ordered stream; QUIC can combine transport and security over UDP.", concepts: ["TCP", "UDP"] },
  { id: "tls", number: "04", label: "TLS", short: "Protect", detail: "When HTTPS is used, the endpoints negotiate cryptographic parameters and authenticate the server before application data flows.", concepts: ["TLS", "Certificates"] },
  { id: "cdn", number: "05", label: "CDN", short: "Cache", detail: "A content delivery edge may serve a fresh cached response or forward a miss toward the origin infrastructure.", concepts: ["Caching", "Availability"] },
  { id: "proxy", number: "06", label: "Proxy", short: "Boundary", detail: "A reverse proxy terminates or forwards connections, applies policy, and creates a stable boundary around origin services.", concepts: ["Reverse proxy", "Rate limits"] },
  { id: "load-balancer", number: "07", label: "Balancer", short: "Route", detail: "A load balancer selects a healthy backend using a routing policy and can redistribute traffic when an instance fails.", concepts: ["Load balancing", "Health checks"] },
  { id: "application", number: "08", label: "Application", short: "Compute", detail: "The application authenticates, validates, runs business logic, and chooses which data or downstream service it needs.", concepts: ["APIs", "Authorization"] },
  { id: "cache", number: "09", label: "Cache", short: "Reuse", detail: "An application or data cache can avoid repeated work, but invalidation, consistency, and eviction policy remain design decisions.", concepts: ["Caching", "Consistency"] },
  { id: "database", number: "10", label: "Database", short: "Persist", detail: "The request may read or write durable data. Query shape, indexes, transactions, and connection pooling affect latency.", concepts: ["Indexes", "Transactions"] },
];

const stagePositions = stages.map((_, index) => [70 + index * 72, index % 2 ? 75 : 45]);

function HttpRequestJourney() {
  const [selectedStage, setSelectedStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const figureRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const selected = stages[selectedStage];

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setSelectedStage((current) => {
        if (current >= stages.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, reduceMotion ? 1100 : 1500);
    return () => window.clearInterval(timer);
  }, [playing, reduceMotion]);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const packet = figureRef.current?.querySelector(".http-journey__packet");
      const activeTrace = figureRef.current?.querySelector(".http-journey__trace--active");
      if (!packet || !activeTrace) return;
      const [targetX, targetY] = stagePositions[selectedStage];
      const [startX, startY] = stagePositions[Math.max(0, selectedStage - 1)];

      if (reduceMotion) {
        gsap.set(packet, { attr: { cx: targetX, cy: targetY }, opacity: 0.85 });
        gsap.set(activeTrace, { strokeDashoffset: 0 });
        return;
      }

      gsap.fromTo(packet, { attr: { cx: startX, cy: startY }, opacity: 0.2 }, { attr: { cx: targetX, cy: targetY }, opacity: 1, duration: .85, ease: "power2.out" });
      gsap.fromTo(activeTrace, { strokeDashoffset: 30 }, { strokeDashoffset: 0, duration: .75, ease: "power1.out" });
    }, figureRef);
    return () => context.revert();
  }, [selectedStage, reduceMotion]);

  const chooseStage = (index) => {
    setSelectedStage(index);
    setPlaying(false);
  };

  return (
    <div className="http-journey" ref={figureRef}>
      <div className="http-journey__toolbar">
        <div><span className="network-kicker">FIGURE 07 / REQUEST PATH</span><strong>{playing ? "Journey playing" : "Inspect a stage"}</strong></div>
        <div className="http-journey__actions"><button type="button" onClick={() => { setSelectedStage(0); setPlaying(true); }}>{playing ? "Restart" : "Play journey"}</button><button type="button" onClick={() => setPlaying((value) => !value)} aria-pressed={playing}>{playing ? "Pause" : "Auto step"}</button></div>
      </div>
      <svg className="http-journey__diagram" viewBox="0 0 800 150" role="img" aria-label="A web request moving from a browser through network and infrastructure stages">
        <defs><linearGradient id="http-journey-gradient" x1="0" x2="1"><stop offset="0" stopColor="#42d9c8" /><stop offset="1" stopColor="#ffb454" /></linearGradient></defs>
        <path className="http-journey__trace" d="M70 45 H790" />
        <path className="http-journey__trace http-journey__trace--active" d={`M70 45 ${stagePositions.slice(1, selectedStage + 1).map(([x, y]) => `L${x} ${y}`).join(" ")}`} />
        {stages.map((stage, index) => { const [x, y] = stagePositions[index]; const active = index === selectedStage; const reached = index <= selectedStage; const numberY = y < 60 ? 24 : -23; const labelY = y < 60 ? -17 : 40; return <g className={`http-journey__node ${active ? "is-selected" : ""} ${reached ? "is-reached" : ""}`} transform={`translate(${x} ${y})`} key={stage.id} role="button" tabIndex="0" aria-label={`Inspect ${stage.label}`} aria-pressed={active} onClick={() => chooseStage(index)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); chooseStage(index); } }}><circle r={active ? 11 : 7} /><text y={numberY} textAnchor="middle">{stage.number}</text><text y={labelY} textAnchor="middle" className="http-journey__node-label">{stage.label}</text></g>; })}
        <circle className="http-journey__packet" cx={stagePositions[0][0]} cy={stagePositions[0][1]} r="4" />
      </svg>
      <div className="http-journey__stages" role="tablist" aria-label="HTTP request journey stages">{stages.map((stage, index) => <button type="button" role="tab" aria-selected={index === selectedStage} className={index === selectedStage ? "is-selected" : ""} onClick={() => chooseStage(index)} key={stage.id}><span>{stage.number}</span><strong>{stage.label}</strong><small>{stage.short}</small></button>)}</div>
      <article className="http-journey__detail" aria-live="polite"><div><span className="network-kicker">STAGE {selected.number} / {selected.short.toUpperCase()}</span><h4>{selected.label}</h4><p>{selected.detail}</p></div><div className="http-journey__concepts"><span>Connects to</span>{selected.concepts.map((concept) => <code key={concept}>{concept}</code>)}</div></article>
      <p className="http-journey__note">A real request may skip or repeat stages because of browser caches, connection reuse, HTTP/2 or HTTP/3 multiplexing, CDN policy, service workers, retries, and infrastructure design. This is a conceptual request path, not a packet capture.</p>
    </div>
  );
}

export default HttpRequestJourney;
