import { useMemo, useState } from "react";

const jobs = [
  { id: "A", name: "API request", duration: 4, priority: 2, color: "teal" },
  { id: "B", name: "Index worker", duration: 3, priority: 1, color: "orange" },
  { id: "C", name: "Log flush", duration: 2, priority: 3, color: "violet" },
  { id: "D", name: "UI thread", duration: 3, priority: 1, color: "blue" },
];

const glossaryTerms = [
  ["Context switch", "Saving one execution context and restoring another so the processor can run a different process or thread."],
  ["Deadlock", "A state where work waits in a cycle for resources that cannot be released without intervention."],
  ["Kernel", "The privileged part of an operating system that manages hardware, processes, memory, and system calls."],
  ["Mutex", "A mutual-exclusion primitive that allows one owner into a critical section at a time."],
  ["Paging", "A virtual-memory technique that maps fixed-size virtual pages to physical frames and can move inactive pages out."],
  ["Process", "An isolated running program with its own address space and operating-system-managed resources."],
  ["Thread", "An execution path within a process that shares much of the process state with sibling threads."],
];

function ProcessFigure() {
  return <div className="os-process-figure"><svg viewBox="0 0 640 260" role="img" aria-label="Operating system process lifecycle"><title>Process lifecycle</title><desc>A process moves from created to ready to running, then waits for input or exits.</desc><g className="os-process-figure__grid">{Array.from({ length: 9 }, (_, index) => <path d={`M${index * 80} 0V260M0 ${index * 32.5}H640`} key={index} />)}</g><path className="os-process-figure__route" d="M105 130 H230 L300 58 H430 M300 58 V202 H430 M430 58 L535 130 M430 202 L535 130" /><circle className="os-process-figure__node os-process-figure__node--orange" cx="105" cy="130" r="25" /><circle className="os-process-figure__node os-process-figure__node--teal" cx="260" cy="130" r="25" /><circle className="os-process-figure__node os-process-figure__node--violet" cx="330" cy="58" r="25" /><circle className="os-process-figure__node os-process-figure__node--blue" cx="330" cy="202" r="25" /><circle className="os-process-figure__node os-process-figure__node--orange" cx="480" cy="58" r="25" /><circle className="os-process-figure__node os-process-figure__node--teal" cx="480" cy="202" r="25" /><circle className="os-process-figure__node os-process-figure__node--violet" cx="560" cy="130" r="25" /><text x="105" y="134" textAnchor="middle">NEW</text><text x="260" y="134" textAnchor="middle">READY</text><text x="330" y="62" textAnchor="middle">RUN</text><text x="330" y="206" textAnchor="middle">WAIT</text><text x="480" y="62" textAnchor="middle">EXIT</text><text x="480" y="206" textAnchor="middle">WAKE</text><text x="560" y="134" textAnchor="middle">DONE</text></svg><div className="os-process-figure__legend"><span>scheduler chooses a runnable task</span><span>interrupts and I/O change state</span></div></div>;
}

function SchedulerLab() {
  const [algorithm, setAlgorithm] = useState("Round robin");
  const [quantum, setQuantum] = useState(2);
  const timeline = useMemo(() => {
    if (algorithm === "FCFS") return jobs.flatMap((job) => Array.from({ length: job.duration }, () => job));
    if (algorithm === "Priority") return [...jobs].sort((a, b) => a.priority - b.priority).flatMap((job) => Array.from({ length: job.duration }, () => job));
    const remaining = new Map(jobs.map((job) => [job.id, job.duration]));
    const result = [];
    let index = 0;
    while (remaining.size && result.length < 30) {
      const job = jobs[index % jobs.length];
      if (remaining.has(job.id)) {
        const slice = Math.min(quantum, remaining.get(job.id));
        for (let unit = 0; unit < slice; unit += 1) result.push(job);
        const next = remaining.get(job.id) - slice;
        if (next) remaining.set(job.id, next); else remaining.delete(job.id);
      }
      index += 1;
    }
    return result;
  }, [algorithm, quantum]);
  return <div className="os-scheduler"><div className="os-scheduler__toolbar"><div><span className="os-kicker">INTERACTIVE SCHEDULING</span><strong>Who gets the next time slice?</strong></div><div className="os-scheduler__controls"><label>Policy<select value={algorithm} onChange={(event) => setAlgorithm(event.target.value)}><option>Round robin</option><option>FCFS</option><option>Priority</option></select></label><label>Quantum<output>{quantum} ticks</output><input type="range" min="1" max="4" value={quantum} onChange={(event) => setQuantum(Number(event.target.value))} /></label></div></div><div className="os-scheduler__queue">{jobs.map((job) => <span className={`os-job os-job--${job.color}`} key={job.id}><b>{job.id}</b>{job.name}<small>work {job.duration} · priority {job.priority}</small></span>)}</div><div className="os-scheduler__timeline" aria-label={`${algorithm} schedule timeline`}>{timeline.map((job, index) => <span className={`os-slice os-slice--${job.color}`} title={`${job.name}, tick ${index + 1}`} key={`${job.id}-${index}`}><b>{job.id}</b></span>)}</div><div className="os-scheduler__caption"><span>{algorithm === "Round robin" ? "Each runnable job receives a bounded time slice before the scheduler considers the next job." : algorithm === "FCFS" ? "First-come, first-served is simple but can make short jobs wait behind a long job." : "Priority scheduling can favor urgent work, but needs a starvation and fairness policy."}</span><code>{timeline.length} CPU ticks / {jobs.length} runnable jobs</code></div></div>;
}

function OperatingSystemsChapter() {
  const [query, setQuery] = useState("");
  const filteredGlossary = useMemo(() => glossaryTerms.filter(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <main className="operating-systems-chapter">
    <section className="os-hero" id="operating-systems-overview"><div className="os-hero__content"><div><p className="os-kicker"><span /> FIELD GUIDE / 09</p><h1>The system<br /><em>between</em> programs.</h1><p>Operating systems coordinate processes, memory, devices, files, and the privileged boundaries that make a machine usable.</p><div className="os-hero__meta"><span>Processes + threads</span><span>Memory + files</span><span>Kernel boundary</span></div></div><ProcessFigure /></div></section>
    <section className="os-section" id="operating-systems-processes"><div className="os-content"><div className="os-heading"><span className="os-kicker">01 / EXECUTION</span><div><h2>Programs become managed work.</h2><p>A process is an operating-system resource boundary; a thread is an execution path inside it. The OS schedules runnable work, handles interrupts, and changes state when work waits for I/O or a lock.</p></div></div><div className="os-process-grid"><article><span>PROCESS</span><strong>Address space</strong><p>Owns a view of memory, handles, files, permissions, and other resources through operating-system rules.</p></article><article><span>THREAD</span><strong>Execution path</strong><p>Shares process state with sibling threads but has its own stack, registers, and scheduling state.</p></article><article><span>CONTEXT SWITCH</span><strong>Change of work</strong><p>Preserves one context and restores another. Switching enables concurrency but consumes time and cache locality.</p></article></div></div></section>
    <section className="os-section os-section--alt" id="operating-systems-scheduling"><div className="os-content"><div className="os-heading"><span className="os-kicker">02 / SCHEDULING</span><div><h2>Fairness is a policy, not a side effect.</h2><p>Schedulers balance throughput, latency, responsiveness, priority, and fairness. The simplified lab makes each policy’s assumption visible without pretending to model a specific kernel.</p></div></div><SchedulerLab /></div></section>
    <section className="os-section" id="operating-systems-concurrency"><div className="os-content"><div className="os-heading"><span className="os-kicker">03 / CONCURRENCY</span><div><h2>Shared state needs a protocol.</h2><p>Concurrency is about overlapping progress; parallelism is simultaneous execution. Race conditions appear when correctness depends on an uncontrolled interleaving.</p></div></div><div className="os-concurrency-grid"><article><b>Mutex</b><span>One owner enters a critical section.</span><code>lock → mutate → unlock</code></article><article><b>Semaphore</b><span>A counter limits concurrent access to a resource pool.</span><code>acquire → work → release</code></article><article><b>Deadlock</b><span>Tasks wait in a cycle for resources that remain held.</span><code>hold A → wait B → hold B</code></article></div><div className="os-callout"><b>Design check:</b> name the shared state, ownership, ordering, cancellation behavior, and failure path before adding a lock.</div></div></section>
    <section className="os-section os-section--alt" id="operating-systems-memory"><div className="os-content"><div className="os-heading"><span className="os-kicker">04 / VIRTUAL MEMORY</span><div><h2>Virtual addresses are a managed promise.</h2><p>Programs use virtual addresses. Page tables map them to physical frames, while the OS and hardware cooperate to isolate processes and move inactive pages when memory pressure rises.</p></div></div><div className="os-memory-flow"><span>virtual page</span><i>→ page table →</i><span>physical frame</span><i>→ cache / memory</i><span>backing store</span></div><div className="os-page-table"><div><b>Virtual page</b><span>0x004</span><small>read / execute</small></div><div><b>Physical frame</b><span>0x1A2</span><small>resident</small></div><div><b>Page fault</b><span>not resident</span><small>OS must retrieve or create the page</small></div></div></div></section>
    <section className="os-section" id="operating-systems-kernel"><div className="os-content"><div className="os-heading"><span className="os-kicker">05 / KERNEL + FILES</span><div><h2>System calls cross a privilege boundary.</h2><p>User programs request protected operations through system calls. The kernel validates arguments, applies policy, coordinates devices, and returns a result or error.</p></div></div><div className="os-kernel-stack"><article><span>USER MODE</span><strong>application</strong><code>open() · read() · write()</code></article><i>system call</i><article><span>KERNEL MODE</span><strong>kernel + drivers</strong><code>scheduler · memory · filesystem</code></article><i>device</i><article><span>HARDWARE</span><strong>disk / network / CPU</strong><code>interrupts · registers · blocks</code></article></div></div></section>
    <section className="os-section os-section--glossary" id="operating-systems-glossary"><div className="os-content"><div className="os-heading"><span className="os-kicker">REFERENCE / SEARCHABLE</span><div><h2>Operating systems glossary</h2></div></div><input className="os-search" aria-label="Search operating systems glossary" placeholder="Search a term" value={query} onChange={(event) => setQuery(event.target.value)} /><div className="os-glossary">{filteredGlossary.map(([term, definition]) => <article key={term}><strong>{term}</strong><p>{definition}</p></article>)}</div></div></section>
  </main>;
}

export default OperatingSystemsChapter;
