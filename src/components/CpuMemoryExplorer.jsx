import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { gsap } from "gsap";

const cycles = [
  ["fetch", "Fetch", "The instruction pointer identifies the next instruction and the control unit reads it."],
  ["decode", "Decode", "The control unit interprets the opcode, registers, addressing mode, and operands."],
  ["execute", "Execute", "The arithmetic logic unit or another execution unit performs the operation."],
  ["writeback", "Write back", "The result changes a register or memory location and the instruction pointer advances."],
];

const instructions = {
  "ADD R1, R2": { label: "ADD", explanation: "Add two register values and write the result to R1.", result: (a, b) => a + b, source: "R1 + R2" },
  "LOAD R1, [0x20]": { label: "LOAD", explanation: "Read the value at a memory address into R1.", result: (a) => a, source: "memory[0x20]" },
  "STORE [0x20], R1": { label: "STORE", explanation: "Write R1 to a memory address; the cache and memory hierarchy may mediate the write.", result: (a) => a, source: "memory[0x20] ← R1" },
  "JUMP 0x40": { label: "JUMP", explanation: "Change the instruction pointer instead of continuing to the next sequential address.", result: (a) => a, source: "IP ← 0x40" },
};

function CpuMemoryExplorer() {
  const [instruction, setInstruction] = useState("ADD R1, R2");
  const [valueA, setValueA] = useState(12);
  const [valueB, setValueB] = useState(7);
  const [cycle, setCycle] = useState(0);
  const figureRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const selectedInstruction = instructions[instruction];
  const result = selectedInstruction.result(valueA, valueB);

  const state = useMemo(() => ({
    register: cycle >= 3 ? result : valueA,
    instructionPointer: cycle >= 3 && instruction.startsWith("JUMP") ? "0x40" : cycle >= 0 ? "0x24" : "0x20",
    cache: cycle >= 1 ? "L1 / hit" : "waiting",
  }), [cycle, instruction, result, valueA]);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const packet = figureRef.current?.querySelector(".cpu-memory__packet");
      if (!packet) return;
      const positions = [[90, 175], [245, 92], [390, 175], [540, 92]];
      const [x, y] = positions[cycle];
      if (reduceMotion) {
        gsap.set(packet, { attr: { cx: x, cy: y }, opacity: .85 });
        return;
      }
      const [fromX, fromY] = positions[Math.max(0, cycle - 1)];
      gsap.fromTo(packet, { attr: { cx: fromX, cy: fromY }, opacity: .2 }, { attr: { cx: x, cy: y }, opacity: 1, duration: .55, ease: "power2.out" });
    }, figureRef);
    return () => context.revert();
  }, [cycle, reduceMotion]);

  return <div className="cpu-memory" ref={figureRef}>
    <div className="cpu-memory__toolbar"><div><span className="architecture-kicker">FIGURE 08 / INSTRUCTION CYCLE</span><strong>{instruction}</strong></div><div className="cpu-memory__actions"><button type="button" onClick={() => setCycle((value) => Math.max(0, value - 1))}>Back</button><button type="button" onClick={() => setCycle((value) => (value + 1) % cycles.length)}>Step</button><button type="button" onClick={() => setCycle(0)}>Reset</button></div></div>
    <div className="cpu-memory__controls"><label>Instruction<select value={instruction} onChange={(event) => { setInstruction(event.target.value); setCycle(0); }}>{Object.keys(instructions).map((item) => <option key={item}>{item}</option>)}</select></label><label>R1 value<output>{valueA}</output><input type="range" min="0" max="31" value={valueA} onChange={(event) => setValueA(Number(event.target.value))} /></label><label>R2 value<output>{valueB}</output><input type="range" min="0" max="31" value={valueB} onChange={(event) => setValueB(Number(event.target.value))} /></label></div>
    <svg className="cpu-memory__diagram" viewBox="0 0 640 230" role="img" aria-label="A simplified processor instruction cycle connected to cache and main memory"><defs><linearGradient id="cpu-memory-gradient" x1="0" x2="1"><stop offset="0" stopColor="#ffb454" /><stop offset="1" stopColor="#42d9c8" /></linearGradient></defs><path className="cpu-memory__route" d="M90 175 L245 92 L390 175 L540 92" /><path className="cpu-memory__memory-route" d="M390 175 V214 H540" /><rect className={`cpu-memory__block ${cycle === 0 ? "is-active" : ""}`} x="38" y="150" width="104" height="50" rx="3" /><rect className={`cpu-memory__block ${cycle === 1 ? "is-active" : ""}`} x="193" y="67" width="104" height="50" rx="3" /><rect className={`cpu-memory__block ${cycle === 2 ? "is-active" : ""}`} x="338" y="150" width="104" height="50" rx="3" /><rect className={`cpu-memory__block ${cycle === 3 ? "is-active" : ""}`} x="488" y="67" width="104" height="50" rx="3" /><text x="90" y="174" textAnchor="middle">FETCH</text><text x="245" y="91" textAnchor="middle">DECODE</text><text x="390" y="174" textAnchor="middle">EXECUTE</text><text x="540" y="91" textAnchor="middle">WRITE BACK</text><rect className="cpu-memory__cpu" x="245" y="135" width="110" height="60" rx="3" /><text x="300" y="160" textAnchor="middle">CPU</text><text x="300" y="178" textAnchor="middle">ALU + control</text><rect className="cpu-memory__cache" x="455" y="150" width="75" height="45" rx="3" /><text x="492" y="174" textAnchor="middle">L1 CACHE</text><rect className="cpu-memory__ram" x="548" y="150" width="70" height="45" rx="3" /><text x="583" y="174" textAnchor="middle">RAM</text><circle className="cpu-memory__packet" cx="90" cy="175" r="5" /></svg>
    <div className="cpu-memory__readout"><div><span>ACTIVE CYCLE</span><strong>{cycles[cycle][1]}</strong><p>{cycles[cycle][2]}</p></div><div><span>STATE</span><code>IP {state.instructionPointer} · {state.cache} · R1 {state.register}</code><small>{selectedInstruction.explanation} {selectedInstruction.source} → {result}</small></div></div>
    <p className="cpu-memory__note">This is a conceptual processor model. Real CPUs may fetch, decode, issue, execute, speculate, reorder, cache, and retire work across many overlapping pipelines.</p>
  </div>;
}

export default CpuMemoryExplorer;
