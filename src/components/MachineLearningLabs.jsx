import { useMemo, useState } from "react";

const regressionPoints = [
  { x: 1, y: 1.2 },
  { x: 2, y: 2.1 },
  { x: 3, y: 3.4 },
  { x: 4, y: 3.8 },
  { x: 5, y: 5.2 },
];

const clusterPoints = [
  { id: "A", x: 1.5, y: 2 }, { id: "B", x: 2.5, y: 1.2 }, { id: "C", x: 2.2, y: 3.2 },
  { id: "D", x: 7.3, y: 7.8 }, { id: "E", x: 8.5, y: 6.8 }, { id: "F", x: 7.4, y: 9 },
  { id: "G", x: 2.2, y: 8 }, { id: "H", x: 3.5, y: 8.7 }, { id: "I", x: 1.2, y: 7.4 },
];

const clusterColors = ["#f09bc9", "#c5e887", "#8db9ff"];

const evaluationExamples = [{ label: 1, score: 0.92 }, { label: 1, score: 0.81 }, { label: 1, score: 0.58 }, { label: 1, score: 0.32 }, { label: 0, score: 0.76 }, { label: 0, score: 0.44 }, { label: 0, score: 0.21 }, { label: 0, score: 0.08 }];

const snippets = {
  regression: `def gradient_step(points, weight, bias, learning_rate):
    predictions = [weight * x + bias for x, _ in points]
    error = [prediction - y for prediction, (_, y) in zip(predictions, points)]
    dw = 2 * sum(e * x for e, (x, _) in zip(error, points)) / len(points)
    db = 2 * sum(error) / len(points)
    return weight - learning_rate * dw, bias - learning_rate * db`,
  clustering: `def kmeans_step(points, centroids):
    groups = [[] for _ in centroids]
    for point in points:
        nearest = min(range(len(centroids)),
                      key=lambda i: distance(point, centroids[i]))
        groups[nearest].append(point)
    updated = [mean(group) if group else center
               for group, center in zip(groups, centroids)]
    return updated`,
  neural: `def neuron(inputs, weights, bias):
    weighted_sum = sum(x * w for x, w in zip(inputs, weights)) + bias
    return max(0, weighted_sum)  # ReLU activation`,
  evaluation: `def classify(score, threshold=0.5):
    return 1 if score >= threshold else 0

predictions = [classify(score) for score in scores]
true_positives = sum(y == 1 and p == 1
                     for y, p in zip(labels, predictions))`,
  pipeline: `X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)  # never fit on test data`,
};

function CodeSnippet({ code, label }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="ml-engineering__code">
      <div className="ml-engineering__code-bar">
        <span>{label}.py</span>
        <button type="button" onClick={copyCode}>{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre tabIndex="0"><code>{code}</code></pre>
    </div>
  );
}

function LabFrame({ eyebrow, title, description, code, codeLabel, children }) {
  return (
    <div className="ml-engineering__lab">
      <div className="ml-engineering__lab-head">
        <div>
          <p className="ml-engineering__eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span className="ml-engineering__lab-status">Interactive</span>
      </div>
      <div className="ml-engineering__lab-body">
        <div className="ml-engineering__workspace">{children}</div>
        <CodeSnippet code={code} label={codeLabel} />
      </div>
    </div>
  );
}

function RegressionLab() {
  const [weight, setWeight] = useState(0);
  const [bias, setBias] = useState(0);
  const [step, setStep] = useState(0);
  const learningRate = 0.04;
  const gradients = useMemo(() => {
    const errors = regressionPoints.map(({ x, y }) => weight * x + bias - y);
    return {
      weight: 2 * errors.reduce((sum, error, index) => sum + error * regressionPoints[index].x, 0) / regressionPoints.length,
      bias: 2 * errors.reduce((sum, error) => sum + error, 0) / regressionPoints.length,
    };
  }, [bias, weight]);
  const mse = regressionPoints.reduce((sum, { x, y }) => sum + (weight * x + bias - y) ** 2, 0) / regressionPoints.length;

  const runStep = () => {
    setWeight((value) => value - learningRate * gradients.weight);
    setBias((value) => value - learningRate * gradients.bias);
    setStep((value) => value + 1);
  };

  const reset = () => { setWeight(0); setBias(0); setStep(0); };
  const plotX = (value) => 28 + value * 56;
  const plotY = (value) => 184 - Math.max(0, Math.min(6, value)) * 27;

  return (
    <LabFrame eyebrow="01 / supervised learning" title="Fit a line with gradient descent" description="The model starts with a bad line. Each step follows the error gradient to reduce mean squared error." code={snippets.regression} codeLabel="gradient-descent">
      <div className="ml-engineering__chart-wrap">
        <svg className="ml-engineering__chart" viewBox="0 0 340 220" role="img" aria-label="Regression points and fitted line">
          {[0, 1, 2, 3, 4, 5].map((tick) => <line key={`h-${tick}`} x1="28" x2="308" y1={plotY(tick)} y2={plotY(tick)} className="ml-engineering__gridline" />)}
          {regressionPoints.map(({ x, y }) => <circle key={x} cx={plotX(x)} cy={plotY(y)} r="5" className="ml-engineering__point" />)}
          <line x1={plotX(0)} y1={plotY(bias)} x2={plotX(5)} y2={plotY(weight * 5 + bias)} className="ml-engineering__fit" />
        </svg>
      </div>
      <div className="ml-engineering__metrics">
        <div><span>Step</span><strong>{step}</strong></div>
        <div><span>Weight</span><strong>{weight.toFixed(2)}</strong></div>
        <div><span>Bias</span><strong>{bias.toFixed(2)}</strong></div>
        <div><span>MSE</span><strong>{mse.toFixed(2)}</strong></div>
      </div>
      <div className="ml-engineering__actions">
        <button type="button" className="ml-engineering__button ml-engineering__button--primary" onClick={runStep}>Run one gradient step</button>
        <button type="button" className="ml-engineering__button" onClick={reset}>Reset</button>
      </div>
      <p className="ml-engineering__hint">Run several steps and watch the error fall. This is the optimization loop behind the model fit.</p>
    </LabFrame>
  );
}

function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

function assignClusters(points, centroids) {
  return points.map((point) => centroids.reduce((best, centroid, index) => distance(point, centroid) < best.distance ? { index, distance: distance(point, centroid) } : best, { index: 0, distance: Number.POSITIVE_INFINITY }).index);
}

function updateCentroids(points, assignments, centroids) {
  return centroids.map((centroid, index) => {
    const group = points.filter((_, pointIndex) => assignments[pointIndex] === index);
    if (!group.length) return centroid;
    return { x: group.reduce((sum, point) => sum + point.x, 0) / group.length, y: group.reduce((sum, point) => sum + point.y, 0) / group.length };
  });
}

function KMeansLab() {
  const [k, setK] = useState(2);
  const [centroids, setCentroids] = useState([{ x: 2, y: 2 }, { x: 8, y: 8 }, { x: 2, y: 8 }]);
  const [assignments, setAssignments] = useState(() => assignClusters(clusterPoints, centroids));
  const [iteration, setIteration] = useState(0);

  const run = (count = 1) => {
    let nextCentroids = centroids.slice(0, k);
    let nextAssignments = assignments;
    for (let index = 0; index < count; index += 1) {
      nextAssignments = assignClusters(clusterPoints, nextCentroids);
      nextCentroids = updateCentroids(clusterPoints, nextAssignments, nextCentroids);
    }
    setAssignments(nextAssignments);
    setCentroids(nextCentroids);
    setIteration((value) => value + count);
  };

  const reset = (nextK = k) => {
    const nextCentroids = [{ x: 2, y: 2 }, { x: 8, y: 8 }, { x: 2, y: 8 }].slice(0, nextK);
    setK(nextK);
    setCentroids(nextCentroids);
    setAssignments(assignClusters(clusterPoints, nextCentroids));
    setIteration(0);
  };

  return (
    <LabFrame eyebrow="02 / unsupervised learning" title="Let K-means find the groups" description="K-means alternates between assigning each point to its nearest centroid and moving each centroid to the mean of its group." code={snippets.clustering} codeLabel="k-means">
      <div className="ml-engineering__toolbar">
        <label>Clusters <select value={k} onChange={(event) => reset(Number(event.target.value))}><option value="2">2</option><option value="3">3</option></select></label>
        <span>Iteration {iteration}</span>
      </div>
      <svg className="ml-engineering__cluster-chart" viewBox="0 0 420 260" role="img" aria-label="K-means cluster assignments">
        {[0, 1, 2, 3, 4, 5].map((tick) => <line key={`v-${tick}`} x1={42 + tick * 66} x2={42 + tick * 66} y1="18" y2="238" className="ml-engineering__gridline" />)}
        {clusterPoints.map((point, index) => <circle key={point.id} cx={42 + point.x * 33} cy={238 - point.y * 22} r="7" fill={clusterColors[assignments[index] ?? 0]} className="ml-engineering__cluster-point" />)}
        {centroids.slice(0, k).map((centroid, index) => <g key={`${centroid.x}-${centroid.y}`}><circle cx={42 + centroid.x * 33} cy={238 - centroid.y * 22} r="12" fill="none" stroke={clusterColors[index]} strokeWidth="2" /><path d={`M ${35 + centroid.x * 33} ${238 - centroid.y * 22} L ${49 + centroid.x * 33} ${238 - centroid.y * 22} M ${42 + centroid.x * 33} ${231 - centroid.y * 22} L ${42 + centroid.x * 33} ${245 - centroid.y * 22}`} stroke={clusterColors[index]} /></g>)}
      </svg>
      <div className="ml-engineering__actions"><button type="button" className="ml-engineering__button ml-engineering__button--primary" onClick={() => run()}>Run one iteration</button><button type="button" className="ml-engineering__button" onClick={() => run(5)}>Run five</button><button type="button" className="ml-engineering__button" onClick={() => reset()}>Reset</button></div>
      <p className="ml-engineering__hint">The colored cross is a centroid. Try two clusters, then three, and compare the business meaning of the groups.</p>
    </LabFrame>
  );
}

function NeuralNetworkLab() {
  const [inputOne, setInputOne] = useState(0.7);
  const [inputTwo, setInputTwo] = useState(0.3);
  const [activation, setActivation] = useState("relu");
  const weightedSum = inputOne * 0.8 + inputTwo * -0.4 + 0.1;
  const output = activation === "relu" ? Math.max(0, weightedSum) : 1 / (1 + Math.exp(-weightedSum));

  return (
    <LabFrame eyebrow="03 / neural networks" title="Trace one neuron" description="A neuron is a weighted sum followed by an activation function. Move the inputs and see how the output changes." code={snippets.neural} codeLabel="neuron">
      <div className="ml-engineering__neuron">
        <div className="ml-engineering__neuron-inputs"><label>x1 <input type="range" min="0" max="1" step="0.05" value={inputOne} onChange={(event) => setInputOne(Number(event.target.value))} /><output>{inputOne.toFixed(2)}</output></label><label>x2 <input type="range" min="0" max="1" step="0.05" value={inputTwo} onChange={(event) => setInputTwo(Number(event.target.value))} /><output>{inputTwo.toFixed(2)}</output></label></div>
        <div className="ml-engineering__neuron-flow"><span>x1 * 0.8</span><i>+</i><span>x2 * -0.4</span><i>+</i><span>bias 0.1</span><b>→</b><strong>{output.toFixed(2)}</strong></div>
        <label className="ml-engineering__select-label">Activation<select value={activation} onChange={(event) => setActivation(event.target.value)}><option value="relu">ReLU</option><option value="sigmoid">Sigmoid</option></select></label>
      </div>
      <div className="ml-engineering__metrics"><div><span>Weighted sum</span><strong>{weightedSum.toFixed(2)}</strong></div><div><span>Activation</span><strong>{activation}</strong></div><div><span>Output</span><strong>{output.toFixed(2)}</strong></div></div>
      <p className="ml-engineering__hint">One neuron is simple. Layers compose many of these functions so the network can represent nonlinear relationships.</p>
    </LabFrame>
  );
}

function EvaluationLab() {
  const [threshold, setThreshold] = useState(0.5);
  const matrix = useMemo(() => evaluationExamples.reduce((result, item) => { const predicted = item.score >= threshold ? 1 : 0; result[`${item.label}${predicted}`] += 1; return result; }, { "11": 0, "10": 0, "01": 0, "00": 0 }), [threshold]);
  const precision = matrix["11"] / Math.max(1, matrix["11"] + matrix["01"]);
  const recall = matrix["11"] / Math.max(1, matrix["11"] + matrix["10"]);

  return (
    <LabFrame eyebrow="04 / evaluation" title="Choose the threshold, choose the trade-off" description="A model score is not a decision. The threshold changes false positives and false negatives, so choose it against the cost of being wrong." code={snippets.evaluation} codeLabel="evaluate">
      <label className="ml-engineering__range">Decision threshold <output>{threshold.toFixed(2)}</output><input type="range" min="0.1" max="0.9" step="0.05" value={threshold} onChange={(event) => setThreshold(Number(event.target.value))} /></label>
      <div className="ml-engineering__confusion"><div><span>True positive</span><strong>{matrix["11"]}</strong></div><div><span>False positive</span><strong>{matrix["01"]}</strong></div><div><span>False negative</span><strong>{matrix["10"]}</strong></div><div><span>True negative</span><strong>{matrix["00"]}</strong></div></div>
      <div className="ml-engineering__metrics"><div><span>Precision</span><strong>{Math.round(precision * 100)}%</strong></div><div><span>Recall</span><strong>{Math.round(recall * 100)}%</strong></div></div>
      <p className="ml-engineering__hint">Lower the threshold to catch more positives. Then ask whether the extra false alarms are acceptable for the actual user and system.</p>
    </LabFrame>
  );
}

function PipelineLab() {
  const pipelineSteps = ["Define the target", "Split before fitting", "Transform train data", "Evaluate on held-out data", "Monitor after release"];
  const [completed, setCompleted] = useState([]);
  const toggle = (step) => setCompleted((current) => current.includes(step) ? current.filter((item) => item !== step) : [...current, step]);

  return (
    <LabFrame eyebrow="05 / production workflow" title="Build a pipeline that does not leak" description="Click the checks you would require before shipping. A high score from a leaky pipeline is still a failed experiment." code={snippets.pipeline} codeLabel="pipeline">
      <div className="ml-engineering__checks">{pipelineSteps.map((step, index) => <button type="button" key={step} className={completed.includes(step) ? "active" : ""} onClick={() => toggle(step)}><span>{completed.includes(step) ? "✓" : `0${index + 1}`}</span><strong>{step}</strong></button>)}</div>
      <div className="ml-engineering__pipeline-score"><span>Release readiness</span><strong>{completed.length}/{pipelineSteps.length}</strong><div><i style={{ width: `${completed.length / pipelineSteps.length * 100}%` }} /></div></div>
      <p className="ml-engineering__hint">The engineering work continues after training: version data and code, log predictions, watch drift, and keep a rollback path.</p>
    </LabFrame>
  );
}

export { EvaluationLab, KMeansLab, NeuralNetworkLab, PipelineLab, RegressionLab };
