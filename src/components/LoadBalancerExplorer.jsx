import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { gsap } from "gsap";

const strategies = {
  "Round robin": "Requests move through healthy servers in order.",
  "Least connections": "The next request prefers the server with the fewest active connections.",
  "Weighted round robin": "Higher-capacity servers receive more traffic through explicit weights.",
  "IP hash": "A stable client key tends to return to the same healthy server until it becomes unavailable.",
};

const serverNames = ["API 01", "API 02", "API 03", "API 04"];
const clients = ["browser-a", "browser-b", "service-c", "mobile-d"];
const baselineConnections = [2, 1, 3, 0];
const defaultWeights = [3, 2, 1, 1];
const backendY = [62, 128, 194, 260];
const clientY = [78, 122, 166, 210];

function hashClient(value) {
  return Array.from(value).reduce((total, character) => total + character.charCodeAt(0), 0);
}

function chooseAssignments(strategy, traffic, failed, weights) {
  const available = serverNames.map((_, index) => index).filter((index) => index !== failed);
  if (!available.length) return Array.from({ length: traffic }, () => null);

  const weightedPool = available.flatMap((index) => Array.from({ length: weights[index] }, () => index));
  const leastConnectionCounts = [...baselineConnections];

  return Array.from({ length: traffic }, (_, index) => {
    if (strategy === "Least connections") {
      const target = available.reduce((best, candidate) => (
        leastConnectionCounts[candidate] < leastConnectionCounts[best] ? candidate : best
      ), available[0]);
      leastConnectionCounts[target] += 1;
      return target;
    }

    if (strategy === "Weighted round robin") return weightedPool[index % weightedPool.length];
    if (strategy === "IP hash") return available[hashClient(clients[index % clients.length]) % available.length];
    return available[index % available.length];
  });
}

function LoadBalancerExplorer() {
  const [strategy, setStrategy] = useState("Round robin");
  const [layer, setLayer] = useState("Layer 7");
  const [failed, setFailed] = useState(-1);
  const [traffic, setTraffic] = useState(6);
  const [weights, setWeights] = useState(defaultWeights);
  const figureRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const assignments = useMemo(() => chooseAssignments(strategy, traffic, failed, weights), [failed, strategy, traffic, weights]);
  const counts = serverNames.map((_, index) => assignments.filter((target) => target === index).length);
  const healthyCount = serverNames.length - (failed === -1 ? 0 : 1);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const signals = gsap.utils.toArray(".lb-signal");
      const routes = gsap.utils.toArray(".lb-route--active");

      if (reduceMotion) {
        gsap.set(routes, { strokeDashoffset: 0 });
        signals.forEach((signal) => {
          gsap.set(signal, {
            opacity: 0.75,
            attr: { cx: 650, cy: signal.dataset.targetY },
          });
        });
        return;
      }

      gsap.to(routes, {
        strokeDashoffset: -48,
        duration: 1.5,
        ease: "none",
        repeat: -1,
      });

      signals.forEach((signal, index) => {
        const timeline = gsap.timeline({
          delay: index * 0.11,
          repeat: -1,
          repeatDelay: 0.9,
        });
        timeline
          .set(signal, { opacity: 0, attr: { cx: 110, cy: signal.dataset.startY } })
          .to(signal, { opacity: 1, duration: 0.12 })
          .to(signal, { attr: { cx: 350, cy: 161 }, duration: 0.44, ease: "power1.in" })
          .to(signal, { attr: { cx: 650, cy: signal.dataset.targetY }, duration: 0.7, ease: "power1.out" })
          .to(signal, { opacity: 0, duration: 0.16 });
      });
    }, figureRef);

    return () => context.revert();
  }, [assignments, reduceMotion]);

  return (
    <section className="lb-explorer" id="cloud-load-balancer" aria-labelledby="load-balancer-title">
      <header className="lb-explorer__heading">
        <div>
          <p className="cloud-kicker">REFERENCE EXPLORER / CLOUD</p>
          <h2 id="load-balancer-title">How a load balancer works</h2>
        </div>
        <p>Requests enter one stable endpoint. The balancer applies a routing policy, checks backend health, and forwards traffic to an available service.</p>
      </header>

      <div className="lb-explorer__controls" aria-label="Load balancer controls">
        <label>
          Routing strategy
          <select value={strategy} onChange={(event) => setStrategy(event.target.value)}>
            {Object.keys(strategies).map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Traffic volume
          <output>{traffic} requests</output>
          <input type="range" min="2" max="8" value={traffic} onChange={(event) => setTraffic(Number(event.target.value))} />
        </label>
        <label>
          Routing layer
          <select value={layer} onChange={(event) => setLayer(event.target.value)}>
            <option>Layer 4</option>
            <option>Layer 7</option>
          </select>
        </label>
        <label>
          Simulate failure
          <select value={failed} onChange={(event) => setFailed(Number(event.target.value))}>
            <option value={-1}>All healthy</option>
            {serverNames.map((server, index) => <option value={index} key={server}>{server} offline</option>)}
          </select>
        </label>
      </div>
      <div className="lb-weight-controls" aria-label="Backend weight controls"><span>Weighted configuration</span>{serverNames.map((server, index) => <label key={server}>{server}<output>{weights[index]}</output><input type="range" min="1" max="5" value={weights[index]} onChange={(event) => setWeights((current) => current.map((value, itemIndex) => itemIndex === index ? Number(event.target.value) : value))} /></label>)}</div>

      <div className="lb-explorer__figure" ref={figureRef}>
        <div className="lb-topology-panel">
          <div className="lb-topology-panel__heading">
            <span>Traffic topology</span>
            <small>health checks + request routing</small>
          </div>
          <svg className="lb-topology" viewBox="0 0 760 322" role="img" aria-label="Clients route through a load balancer to four API backends">
            <defs>
              <linearGradient id="lb-route-gradient" x1="0" x2="1">
                <stop offset="0" stopColor="#42d9c8" />
                <stop offset="1" stopColor="#ffb454" />
              </linearGradient>
            </defs>
            {clientY.map((y, index) => <path className="lb-route lb-route--client" d={`M 112 ${y} C 180 ${y}, 242 161, 350 161`} key={`client-route-${index}`} />)}
            {backendY.map((y, index) => <path className={`lb-route ${failed === index ? "lb-route--failed" : "lb-route--active"}`} d={`M 390 161 C 480 161, 530 ${y}, 650 ${y}`} key={`backend-route-${index}`} />)}
            {backendY.map((y, index) => <path className="lb-health-route" d={`M 416 183 C 500 183, 550 ${y + 18}, 632 ${y + 18}`} key={`health-route-${index}`} />)}
            <circle className="lb-topology__node lb-topology__node--client" cx="92" cy="161" r="26" />
            <circle className="lb-topology__node lb-topology__node--balancer" cx="370" cy="161" r="31" />
            {backendY.map((y, index) => <circle className={`lb-topology__node ${failed === index ? "lb-topology__node--failed" : "lb-topology__node--backend"}`} cx="670" cy={y} r="21" key={`backend-node-${index}`} />)}
            {assignments.map((target, index) => target === null ? null : (
              <circle
                className="lb-signal"
                data-start-y={clientY[index % clientY.length]}
                data-target-y={backendY[target]}
                cx="110"
                cy={clientY[index % clientY.length]}
                r="5"
                key={`${strategy}-${failed}-${traffic}-${index}`}
              />
            ))}
            <text className="lb-topology__label" x="58" y="214">CLIENTS</text>
            <text className="lb-topology__label" x="330" y="216">BALANCER</text>
            <text className="lb-topology__label" x="625" y="309">BACKEND POOL</text>
          </svg>
          <div className="lb-topology__legend"><span><i className="is-signal" /> request signal</span><span><i className="is-health" /> health check</span><span><i className="is-failed" /> unavailable route</span></div>
        </div>

        <aside className="lb-backend-panel" aria-label="Backend health and routing results">
          <div className="lb-backend-panel__heading"><span>Backend pool</span><strong>{healthyCount}/4 healthy</strong></div>
          <div className="lb-client-list"><span className="lb-panel-label">CLIENT KEYS</span>{clients.map((client) => <code key={client}>{client}</code>)}</div>
          <div className="lb-server-list">
            {serverNames.map((server, index) => {
              const isFailed = failed === index;
              return (
                <div className={`lb-server-card ${isFailed ? "is-failed" : ""}`} key={server}>
                  <div className="lb-server-card__top"><span><i />{server}</span><strong>{isFailed ? "OFFLINE" : "HEALTHY"}</strong></div>
                  <div className="lb-server-card__meta"><span>{isFailed ? "Removed from routing" : `${counts[index]} active requests`}</span><span>weight {weights[index]}</span></div>
                  <div className="lb-server-card__bar"><i style={{ transform: `scaleX(${isFailed ? 0.06 : Math.max(0.08, counts[index] / Math.max(1, traffic))})` }} /></div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      <div className="lb-explorer__explanation">
        <strong>{strategy} / {layer}</strong>
        <span>{strategies[strategy]}</span>
        <small>{layer === "Layer 4" ? "The balancer reasons about connection and transport information." : "The balancer can inspect application details such as host, path, headers, or cookies."} Least-connections counts start from a small illustrative active-connection baseline; the explorer shows the routing assumption, not a production scheduler.</small>
      </div>
    </section>
  );
}

export default LoadBalancerExplorer;
