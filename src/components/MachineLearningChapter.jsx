import { useState } from "react";
import { EvaluationLab, KMeansLab, NeuralNetworkLab, PipelineLab, RegressionLab } from "./MachineLearningLabs";
import "../machine-learning-engineering.css";

const learningLoop = [
  ["01", "Frame", "What decision should this system improve?", "ml-overview"],
  ["02", "Prepare", "What does each row mean, and can the model see it?", "ml-prepare"],
  ["03", "Fit", "Which model can learn the signal with acceptable cost?", "ml-fit"],
  ["04", "Evaluate", "Does it generalize, and what happens when it is wrong?", "ml-evaluate"],
  ["05", "Operate", "How will we monitor, update, and roll it back?", "ml-responsible"],
];

const algorithmCards = [
  ["Linear regression", "Predict a number", "Start with an explainable line. Fit parameters by reducing error."],
  ["Logistic regression", "Predict a class", "Turn a weighted sum into a probability, then choose a threshold."],
  ["K-means", "Find groups", "Assign points to the nearest center, then move centers to the mean."],
  ["Neural network", "Learn representations", "Compose weighted sums and nonlinear activations into layers."],
];

const checks = [
  { question: "What does unsupervised learning start without?", answers: ["Features", "Labels", "A dataset"], correct: 1, explanation: "It finds structure in examples without a known target label." },
  { question: "Which model is a direct baseline for a continuous target?", answers: ["Linear regression", "K-means", "A confusion matrix"], correct: 0, explanation: "Regression models predict numeric outcomes such as price or demand." },
  { question: "Why use an activation function?", answers: ["To store the dataset", "To add nonlinearity", "To split the test set"], correct: 1, explanation: "Without nonlinear activations, stacked layers collapse into one linear function." },
];

function SectionHeader({ number, eyebrow, title, description }) {
  return (
    <header className="ml-engineering__section-head">
      <p className="section-label">{number} / {eyebrow}</p>
      <div><h2>{title}</h2><p>{description}</p></div>
    </header>
  );
}

function QuickCheck() {
  const [question, setQuestion] = useState(0);
  const [answer, setAnswer] = useState(null);
  const current = checks[question];
  const choose = (index) => setAnswer(index);

  return (
    <div className="ml-engineering__check">
      <div><p className="ml-engineering__eyebrow">Fast comprehension check</p><strong>{current.question}</strong></div>
      <div className="ml-engineering__check-options">{current.answers.map((option, index) => <button type="button" key={option} className={answer === index ? (index === current.correct ? "correct" : "incorrect") : ""} onClick={() => choose(index)}>{String.fromCharCode(65 + index)}. {option}</button>)}</div>
      {answer !== null && <p className={answer === current.correct ? "ml-engineering__check-result correct" : "ml-engineering__check-result incorrect"}>{answer === current.correct ? "Correct. " : "Not quite. "}{current.explanation}</p>}
      <button type="button" className="ml-engineering__next" onClick={() => { setQuestion((value) => (value + 1) % checks.length); setAnswer(null); }}>Next check →</button>
    </div>
  );
}

function MachineLearningChapter() {
  return (
    <main className="ml-engineering">
      <section className="ml-engineering__hero" id="ml-overview">
        <div className="ml-engineering__hero-content">
          <div>
            <p className="section-label">FIELD GUIDE / D789 / BUILD IT</p>
            <h1>Machine learning is code around data.</h1>
            <p className="ml-engineering__lede">Learn the engineering loop: shape data, fit a model, inspect the behavior, and ship a decision you can explain.</p>
            <div className="ml-engineering__hero-actions"><a href="#ml-map">Start with the loop ↓</a><span>5 short labs · Python examples</span></div>
          </div>
          <div className="ml-engineering__terminal" aria-label="Machine learning engineering loop"><div><span>ml_pipeline.py</span><i>● ● ●</i></div><pre><code>{"data → features → model\n              ↓\n       prediction → decision\n              ↓\n       test → monitor → improve"}</code></pre><strong>Make the behavior visible.</strong></div>
        </div>
      </section>

      <section className="ml-engineering__section ml-engineering__section--map" id="ml-map">
        <div className="ml-engineering__content">
          <SectionHeader number="01" eyebrow="the loop" title="Do less memorizing. Trace the system." description="The useful question is not “which algorithm is the answer?” It is “what code turns these inputs into a trustworthy decision?”" />
          <div className="ml-engineering__loop">{learningLoop.map(([number, title, description, anchor]) => <a href={`#${anchor}`} key={title}><span>{number}</span><strong>{title}</strong><p>{description}</p></a>)}</div>
        </div>
      </section>

      <section className="ml-engineering__section" id="ml-prepare">
        <div className="ml-engineering__content">
          <span id="ml-preprocessing" className="ml-engineering__anchor-target" />
          <SectionHeader number="02" eyebrow="prepare" title="The dataset is part of the implementation." description="Rows, columns, missing values, encodings, and the train/test boundary all change what the model can learn." />
          <PipelineLab />
        </div>
      </section>

      <section className="ml-engineering__section ml-engineering__section--alt" id="ml-fit">
        <div className="ml-engineering__content">
          <span id="ml-models" className="ml-engineering__anchor-target" />
          <SectionHeader number="03" eyebrow="fit" title="Pick the smallest model that explains the signal." description="These are implementation families, not magic buttons. Start with a baseline you can inspect, then earn complexity with evidence." />
          <div className="ml-engineering__algorithm-grid">{algorithmCards.map(([name, goal, description]) => <article key={name}><span>{goal}</span><h3>{name}</h3><p>{description}</p></article>)}</div>
          <RegressionLab />
          <KMeansLab />
          <NeuralNetworkLab />
        </div>
      </section>

      <section className="ml-engineering__section" id="ml-evaluate">
        <div className="ml-engineering__content">
          <SectionHeader number="04" eyebrow="evaluate" title="A score is not evidence until you inspect the errors." description="Accuracy can hide the failure mode. Use the metric and threshold that match the decision cost, then look at the examples that went wrong." />
          <EvaluationLab />
          <QuickCheck />
        </div>
      </section>

      <section className="ml-engineering__section ml-engineering__section--alt" id="ml-responsible">
        <div className="ml-engineering__content">
          <SectionHeader number="05" eyebrow="operate" title="A model is production code with a feedback loop." description="Version the data and model, log the path to each prediction, watch for drift, and keep a person accountable for consequential decisions." />
          <div className="ml-engineering__production-grid"><article><span className="ml-engineering__eyebrow">Before release</span><h3>Make it reproducible.</h3><p>Pin dependencies, version features, record training data, document assumptions, and test representative subgroups.</p></article><article><span className="ml-engineering__eyebrow">After release</span><h3>Make it observable.</h3><p>Track input drift, output quality, latency, cost, failures, and the human override path.</p></article><article><span className="ml-engineering__eyebrow">When it fails</span><h3>Make it reversible.</h3><p>Keep a baseline, define rollback criteria, and give the team a clear incident owner.</p></article></div>
        </div>
      </section>
    </main>
  );
}

export default MachineLearningChapter;
