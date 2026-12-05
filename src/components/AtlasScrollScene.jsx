import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function AtlasScrollScene() {
  const sceneRef = useRef(null);
  useLayoutEffect(() => {
    const root = sceneRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 72%", end: "bottom 32%", scrub: 1, invalidateOnRefresh: true },
      });
      timeline.fromTo(".atlas-scroll-scene__packet", { x: -130, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: "none" })
        .fromTo(".atlas-scroll-scene__node--memory", { y: 30, opacity: .3 }, { y: 0, opacity: 1, duration: .6 }, "<.2")
        .fromTo(".atlas-scroll-scene__node--decision", { y: -30, opacity: .3 }, { y: 0, opacity: 1, duration: .6 }, "<.15")
        .fromTo(".atlas-scroll-scene__line", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: .7 }, "<")
        .fromTo(".atlas-scroll-scene__annotation", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, stagger: .18 }, "<.15");
    }, root);
    return () => context.revert();
  }, []);

  return <section className="atlas-scroll-scene" ref={sceneRef} aria-labelledby="atlas-scroll-scene-title"><div className="atlas-scroll-scene__copy"><p className="atlas-kicker">ONE MECHANISM / MANY SCALES</p><h2 id="atlas-scroll-scene-title">A request is never just a request.</h2><p>Follow one piece of information as it moves through memory, a decision, and the larger system that gives it meaning.</p><span className="atlas-scroll-scene__hint">Scroll to run the trace</span></div><div className="atlas-scroll-scene__figure"><div className="atlas-scroll-scene__lane"><span className="atlas-scroll-scene__annotation atlas-scroll-scene__annotation--one">01 / INPUT</span><div className="atlas-scroll-scene__node atlas-scroll-scene__node--memory"><small>MEMORY</small><b>0101</b><i /><i /><i /></div><span className="atlas-scroll-scene__line" /><span className="atlas-scroll-scene__packet" /><div className="atlas-scroll-scene__node atlas-scroll-scene__node--decision"><small>DECISION</small><b>O(log n)</b><span>compare → branch</span></div><span className="atlas-scroll-scene__annotation atlas-scroll-scene__annotation--two">02 / STATE CHANGE</span></div><div className="atlas-scroll-scene__footer"><span>DATA</span><span>STRUCTURE</span><span>SYSTEM</span></div></div></section>;
}

export default AtlasScrollScene;
