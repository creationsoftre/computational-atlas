export const disciplines = [
  { id: "dsa", number: "01", label: "Data structures", shortLabel: "Structures", accent: "orange", description: "Shape memory, measure growth, and make algorithms legible." },
  { id: "sdlc", number: "02", label: "Software delivery", shortLabel: "Delivery", accent: "blue", description: "Turn intent into tested, observable, changeable software." },
  { id: "architecture", number: "03", label: "Software architecture", shortLabel: "Architecture", accent: "violet", description: "Make boundaries, dependencies, and trade-offs visible." },
  { id: "grc", number: "04", label: "Governance & risk", shortLabel: "Risk", accent: "purple", description: "Connect obligations to controls, evidence, and recovery." },
  { id: "cloud", number: "05", label: "Cloud systems", shortLabel: "Cloud", accent: "teal", description: "Follow requests through elastic infrastructure and trust boundaries." },
  { id: "ml", number: "06", label: "Machine learning", shortLabel: "ML", accent: "pink", description: "Trace data as it becomes a model, a prediction, and a decision." },
];

export const concepts = [
  { id: "big-o", title: "Big O", discipline: "dsa", anchor: "big-o-intro", description: "A language for how work grows as input grows.", tags: ["complexity", "algorithms"], related: ["sorting", "data-structures", "query-plans"] },
  { id: "data-structures", title: "Data structures", discipline: "dsa", anchor: "structures", description: "Memory layouts that make relationships and operations explicit.", tags: ["memory", "graphs"], related: ["big-o", "sorting", "architecture-boundaries"] },
  { id: "sorting", title: "Sorting", discipline: "dsa", anchor: "sort-algorithms", description: "Rearranging data with different costs, constraints, and guarantees.", tags: ["algorithms", "comparison"], related: ["big-o", "data-structures", "query-plans"] },
  { id: "query-plans", title: "Indexes & query plans", discipline: "dsa", anchor: "databases", description: "How data shape changes the path a database takes to answer a question.", tags: ["databases", "performance"], related: ["data-structures", "big-o", "cloud-networking"] },
  { id: "requirements", title: "Requirements", discipline: "sdlc", anchor: "sdlc-phases", description: "A shared description of the problem, users, constraints, and evidence.", tags: ["delivery", "product"], related: ["testing", "architecture-boundaries", "risk"] },
  { id: "testing", title: "Testing", discipline: "sdlc", anchor: "sdlc-testing", description: "Evidence that software behaves as intended and fails usefully.", tags: ["quality", "feedback"], related: ["requirements", "deployment", "observability"] },
  { id: "deployment", title: "Deployment", discipline: "sdlc", anchor: "sdlc-delivery", description: "Moving a change through environments with a reversible signal.", tags: ["delivery", "operations"], related: ["testing", "cloud-networking", "observability"] },
  { id: "architecture-boundaries", title: "Boundaries", discipline: "architecture", anchor: "architecture", description: "Where responsibility stops, contracts begin, and change is contained.", tags: ["design", "systems"], related: ["data-structures", "requirements", "deployment"] },
  { id: "patterns", title: "Patterns", discipline: "architecture", anchor: "architecture-patterns", description: "Reusable structures for recurring design pressures.", tags: ["design", "trade-offs"], related: ["architecture-boundaries", "refactoring", "query-plans"] },
  { id: "refactoring", title: "Refactoring", discipline: "architecture", anchor: "architecture-refactoring", description: "Changing the shape of code while preserving its observable behavior.", tags: ["maintenance", "design"], related: ["patterns", "testing", "architecture-boundaries"] },
  { id: "risk", title: "Risk", discipline: "grc", anchor: "grc-risk", description: "A decision about uncertainty, impact, likelihood, and response.", tags: ["governance", "evidence"], related: ["testing", "controls", "continuity"] },
  { id: "controls", title: "Controls", discipline: "grc", anchor: "grc-controls", description: "Policies and mechanisms that reduce risk and create evidence.", tags: ["governance", "security"], related: ["risk", "continuity", "cloud-security"] },
  { id: "continuity", title: "Continuity", discipline: "grc", anchor: "grc-continuity", description: "Keeping critical work available through disruption and recovery.", tags: ["resilience", "operations"], related: ["risk", "controls", "cloud-networking"] },
  { id: "cloud-networking", title: "Cloud networking", discipline: "cloud", anchor: "cloud-networking", description: "Address space, routes, gateways, and rules that make reachability intentional.", tags: ["infrastructure", "networking"], related: ["load-balancing", "deployment", "cloud-security", "query-plans"] },
  { id: "load-balancing", title: "Load balancing", discipline: "cloud", anchor: "cloud-load-balancer", description: "Distributing requests while checking health and preserving a useful path.", tags: ["networking", "availability"], related: ["cloud-networking", "observability", "deployment"] },
  { id: "cloud-security", title: "Cloud security", discipline: "cloud", anchor: "cloud-security", description: "Identity, encryption, segmentation, and evidence across shared infrastructure.", tags: ["security", "identity"], related: ["controls", "cloud-networking", "risk"] },
  { id: "observability", title: "Observability", discipline: "cloud", anchor: "cloud-operations", description: "Signals that explain what a system is doing and why.", tags: ["operations", "reliability"], related: ["load-balancing", "deployment", "testing"] },
  { id: "preprocessing", title: "Preprocessing", discipline: "ml", anchor: "ml-preprocessing", description: "Transforming raw material without losing meaning or leaking the future.", tags: ["data", "models"], related: ["models", "responsible-ai", "query-plans"] },
  { id: "models", title: "Models & metrics", discipline: "ml", anchor: "ml-models", description: "Choosing representations and evidence that match the decision at hand.", tags: ["data", "evaluation"], related: ["preprocessing", "responsible-ai", "big-o"] },
  { id: "responsible-ai", title: "Responsible AI", discipline: "ml", anchor: "ml-responsible", description: "Safeguards around data, people, decisions, and production change.", tags: ["governance", "security"], related: ["models", "controls", "risk"] },
];

export const conceptById = Object.fromEntries(concepts.map((concept) => [concept.id, concept]));

export function getDiscipline(id) {
  return disciplines.find((discipline) => discipline.id === id);
}

export function getRelatedConcepts(id) {
  return (conceptById[id]?.related ?? []).map((relatedId) => conceptById[relatedId]).filter(Boolean);
}
