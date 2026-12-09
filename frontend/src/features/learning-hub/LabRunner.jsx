import { useEffect, useId, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { setProgress, useHubProgress } from "./useHubProgress";
import { classification, confusion, cosineRanking, forward, mae, rankedChunks, regression, testing, tick, training, vectors } from "./labMath";

const storage = {
  "rag-pipeline": {
    text: "The campus lab opens at nine. The campus lab closes at six. Safety training is required for access. Students can reserve a bench online.",
    query: "lab closes", size: 8, count: 2,
  },
  "agent-workflow": { task: "hours", unavailable: false },
  "machine-learning": { mode: "line", threshold: 0.5 },
  "iot-communication": { value: 24, sample: null, connected: true, delivered: null, lost: false },
  "neural-network": { x: 1, y: 0.5, weight: 0.8, activation: "relu" },
  "vector-search": { x: 2, y: 1, count: 3 },
  "system-design": { arrivals: 80, replicas: 2, cache: 0, second: 0, queue: 0, hits: 0, served: 0, capacity: 60 },
};

const labels = {
  "rag-pipeline": ["Ingest document", "Split chunks", "Represent chunks", "Index passages", "Retrieve evidence", "Build prompt", "Simulate answer"],
  "agent-workflow": ["User input", "Agent decision", "Select tool", "Execute tool", "Observe result", "Respond"],
  "machine-learning": ["Training data", "Fit prediction", "Evaluate held-out data"],
  "iot-communication": ["Sensor", "Microcontroller", "Network", "Server", "Database", "Dashboard"],
  "neural-network": ["Inputs", "Weighted sums", "Hidden activations", "Output"],
  "vector-search": ["Represent vectors", "Score similarity", "Rank neighbours"],
  "system-design": ["Client", "Load balancer and cache", "Backend replicas", "Queue and response"],
};

function Range({ label, value, onChange, min, max, step = 1 }) {
  return <label className="hub-range"><span>{label} <strong>{value}</strong></span><input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} /></label>;
}

function Select({ label, value, onChange, options }) {
  const id = useId();
  return <div className="hub-filter"><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={(event) => onChange(event.target.value)}>{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></div>;
}

function Rag({ data, update, step }) {
  const { text, query, size, count } = data;
  const { chunks, hits } = rankedChunks(text, size, query, count);
  const outputs = [
    <p>Source document contains {text.trim().split(/\s+/).filter(Boolean).length} words.</p>,
    <ol>{chunks.map((chunk) => <li key={chunk.id}>{chunk.text}</li>)}</ol>,
    <p>In a production pipeline, an embedding model maps each chunk to numbers. This lab uses tokens to score text. The first chunk contains {new Set(chunks[0]?.text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).size} unique terms.</p>,
    <><p>Indexed {chunks.length} passage IDs. A production index would store a vector and source metadata for each passage.</p>{chunks.length > 0 && <p>Sample record: document A · passage {chunks[0].id} · offset 0. The retriever sends this ID back with the evidence.</p>}</>,
    hits.length ? <ol>{hits.map(({ id, text, score }) => <li key={id}><strong>Chunk {id} ({score} matched terms)</strong> {text}</li>)}</ol> : <p>No chunks share a query term.</p>,
    <pre>{`Use the evidence to answer, or abstain.\nQuestion: ${query}\nEvidence:\n${hits.map(({ id, text }) => `[${id}] ${text}`).join("\n") || "(none)"}`}</pre>,
    <p>{hits.length ? `Simulated answer template: The highest-ranked evidence is “${hits[0].text}” [${hits[0].id}].` : "Simulated answer: The document has insufficient evidence."}</p>,
  ];
  return <><div className="hub-lab-fields">
    <label>Sample document<textarea maxLength={1200} value={text} onChange={(event) => update({ text: event.target.value })} rows={3} /></label>
    <label>Question<input maxLength={120} value={query} onChange={(event) => update({ query: event.target.value })} /></label>
    <Range label="Words per chunk" value={size} min={4} max={30} onChange={(size) => update({ size })} />
    <Range label="Maximum results" value={count} min={1} max={5} onChange={(count) => update({ count })} />
  </div><div className="hub-lab-output">{outputs[step]}</div></>;
}

function Agent({ data, update, step }) {
  const hours = data.task === "hours";
  const question = hours ? "When is the lab open on Monday?" : "Is the soldering station available?";
  const tool = hours ? "lookup_hours" : "check_equipment";
  const fixture = hours ? "Monday 09:00–18:00" : "Soldering station available at bench 3";
  const outputs = [
    question,
    hours ? "The request needs campus opening hours." : "The request needs an equipment availability record.",
    `Selected ${tool} with ${hours ? "day=mon" : "equipment=soldering_station"}.`,
    data.unavailable ? "Simulated tool timed out." : `Fixture returned: ${fixture}.`,
    data.unavailable ? "No result is available. The workflow must abstain." : "The output contains a matching record and can support a response.",
    data.unavailable ? "I could not verify the answer. Please check with the lab desk." : `The sample catalogue says: ${fixture}.`,
  ];
  return <><div className="hub-lab-fields">
    <Select label="Sample request" value={data.task} onChange={(task) => update({ task })} options={[["hours", "Lab hours"], ["equipment", "Equipment availability"]]} />
    <label className="hub-checkbox"><input type="checkbox" checked={data.unavailable} onChange={(event) => update({ unavailable: event.target.checked })} /> Simulate a tool timeout</label>
  </div><div className="hub-lab-output"><p>{outputs[step]}</p><small>Runs against sample data in the browser.</small></div></>;
}

function MachineLearning({ data, update, step }) {
  const classify = data.mode === "classification";
  const predict = regression(data.mode === "overfit");
  const counts = confusion(data.threshold);
  const x = (value) => 28 + value * 69;
  const y = (value) => 155 - value * 22;
  const curve = Array.from({ length: 41 }, (_, index) => `${x(index / 10)},${y(predict(index / 10))}`).join(" ");
  return <><div className="hub-lab-fields">
    <Select label="Demonstration" value={data.mode} onChange={(mode) => update({ mode })} options={[["line", "Linear regression"], ["overfit", "Polynomial overfitting"], ["classification", "Binary classification"]]} />
    {classify && <Range label="Positive threshold" min={0} max={1} step={0.01} value={data.threshold} onChange={(threshold) => update({ threshold })} />}
  </div><div className="hub-lab-output">
    {classify ? <>
      <p>Eight fixed held-out examples. For each supplied score, predict positive when the score is at least {data.threshold.toFixed(2)}.</p>
      <ul className="hub-inline-data">{classification.map(([score, actual]) => <li key={score}>{score.toFixed(2)} → {score >= data.threshold ? "positive" : "negative"} (actual {actual})</li>)}</ul>
      {step === 2 && <table><caption>Confusion matrix</caption><thead><tr><th scope="col">Actual</th><th scope="col">Predicted positive</th><th scope="col">Predicted negative</th></tr></thead><tbody><tr><th scope="row">Positive</th><td>{counts.tp} TP</td><td>{counts.fn} FN</td></tr><tr><th scope="row">Negative</th><td>{counts.fp} FP</td><td>{counts.tn} TN</td></tr></tbody></table>}
    </> : <>
      <svg className="hub-chart" viewBox="0 0 325 175" role="img" aria-label="Synthetic training samples, fitted curve and held-out samples as they are revealed">
        <path d="M28 14v141h276" fill="none" stroke="#68788b" />
        {step >= 1 && <polyline points={curve} stroke="#0e725b" strokeWidth="3" fill="none" />}
        {training.map(([a, b]) => <circle key={a} cx={x(a)} cy={y(b)} r="5" fill="#174b86" />)}
        {step === 2 && testing.map(([a, b]) => <rect key={a} x={x(a) - 4} y={y(b) - 4} width="8" height="8" fill="#a75022" />)}
      </svg>
      <p>Circles show training samples. {step === 2 && "Squares show held-out samples."}</p>
      {step >= 1 && <p>Training MAE: {mae(training, predict).toFixed(3)}. {step === 2 && `Held-out MAE: ${mae(testing, predict).toFixed(3)}.`}</p>}
    </>}
  </div></>;
}

function Iot({ data, update, step }) {
  const output = [
    `Sensor records ${data.value} °C.`,
    `Microcontroller prepares a sample with value ${data.sample ?? data.value} and unit °C.`,
    data.lost || !data.connected ? "No connection. This sample is dropped when transmission is attempted." : "The network can carry the current sample.",
    data.lost ? "Server received no sample." : "Server validates the message before forwarding it.",
    data.lost ? "No write for this sample." : "Database stores the latest reading.",
    data.delivered === null ? "Dashboard has no delivered reading." : `Dashboard shows the last delivered reading: ${data.delivered} °C.`,
  ];
  return <><div className="hub-lab-fields">
    <Range label="Simulated temperature (°C)" min={0} max={55} value={data.value} onChange={(value) => update({ value })} />
    <label className="hub-checkbox"><input type="checkbox" checked={data.connected} onChange={(event) => update({ connected: event.target.checked })} /> Device connected</label>
  </div><div className="hub-lab-output"><p>{output[step]}</p>{step === 5 && data.lost && <p>The current sample failed to arrive.</p>}</div></>;
}

function Neural({ data, update, step }) {
  const result = forward(data);
  return <><div className="hub-lab-fields">
    <Range label="Input x" value={data.x} min={-2} max={2} step={0.1} onChange={(x) => update({ x })} />
    <Range label="Input y" value={data.y} min={-2} max={2} step={0.1} onChange={(y) => update({ y })} />
    <Range label="Weight x → h₁" value={data.weight} min={-2} max={2} step={0.1} onChange={(weight) => update({ weight })} />
    <Select label="Hidden activation" value={data.activation} onChange={(activation) => update({ activation })} options={[["relu", "ReLU"], ["sigmoid", "Sigmoid"]]} />
  </div><div className="hub-lab-output">
    <svg className="hub-chart" viewBox="0 0 325 142" role="img" aria-label="Two input nodes connect to two hidden nodes, which connect to one output node">
      <path d="M54 44l108 54m-108 0 108-54M54 44h108M54 98h108m0-54 110 27m-110 27 110-27" fill="none" stroke="#68788b" strokeWidth="2" />
      {[[54, 44, "x"], [54, 98, "y"], [162, 44, "h₁"], [162, 98, "h₂"], [272, 71, "out"]].map(([x, y, label], index) => <g key={label}><circle cx={x} cy={y} r="19" fill={index < 2 || (index < 4 && step >= 1) || step === 3 ? "#0e725b" : "#536986"} /><text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontSize="12">{label}</text></g>)}
    </svg>
    <p>x = {data.x}, y = {data.y}</p>
    {step >= 1 && <p>z₁ = {data.weight}x − 0.5y + 0.1 = {result.sums[0].toFixed(3)}. z₂ = 0.25x + 0.75y − 0.3 = {result.sums[1].toFixed(3)}.</p>}
    {step >= 2 && <p>h₁ = {result.hidden[0].toFixed(3)}, h₂ = {result.hidden[1].toFixed(3)} after {data.activation === "relu" ? "ReLU, max(0, z)" : "sigmoid, 1 / (1 + e⁻ᶻ)"}.</p>}
    {step === 3 && <p>Output = 0.8h₁ − 0.4h₂ + 0.2 = <strong>{result.output.toFixed(3)}</strong>.</p>}
  </div></>;
}

function Vector({ data, update, step }) {
  const ranked = cosineRanking(data.x, data.y);
  const x = (value) => 162 + value * 25;
  const y = (value) => 98 - value * 23;
  return <><div className="hub-lab-fields">
    <Range label="Query x" value={data.x} min={-4} max={4} onChange={(x) => update({ x })} />
    <Range label="Query y" value={data.y} min={-4} max={4} onChange={(y) => update({ y })} />
    <Range label="Top k" value={data.count} min={1} max={5} onChange={(count) => update({ count })} />
  </div><div className="hub-lab-output">
    <svg className="hub-chart" viewBox="0 0 325 200" role="img" aria-label="Five hand-selected points and the query vector plotted from the origin">
      <path d="M50 98h224M162 5v186" fill="none" stroke="#68788b" />
      <line x1="162" y1="98" x2={x(data.x)} y2={y(data.y)} stroke="#0e725b" strokeWidth="3" />
      {vectors.map(([label, a, b]) => <g key={label}><circle cx={x(a)} cy={y(b)} r="4" fill="#174b86" /><text x={x(a) + 7} y={y(b) - 7} fontSize="10">{label}</text></g>)}
      <circle cx={x(data.x)} cy={y(data.y)} r="5" fill="none" stroke="#0e725b" strokeWidth="2" />
    </svg>
    <p>Query: ({data.x}, {data.y}). Solid dots are candidate vectors.</p>
    {!ranked.length && <p>Cosine similarity is undefined for a zero-length query.</p>}
    {step === 1 && ranked.length > 0 && <p>Cosine against Circuit [3, 1]: ({data.x} × 3 + {data.y} × 1) ÷ (√({data.x}² + {data.y}²) × √10) = {ranked.find(([label]) => label === "Circuit")[1].toFixed(3)}.</p>}
    {step === 2 && ranked.length > 0 && <ol>{ranked.slice(0, data.count).map(([label, score]) => <li key={label}>{label} <strong>{score.toFixed(3)}</strong></li>)}</ol>}
  </div></>;
}

function System({ data, update, advance, step }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(advance, 1000);
    return () => window.clearInterval(timer);
  }, [advance, playing]);
  return <><div className="hub-lab-fields">
    <Range label="Arrivals per second" value={data.arrivals} min={10} max={200} step={5} onChange={(arrivals) => update({ arrivals })} />
    <Range label="Backend replicas" value={data.replicas} min={1} max={5} onChange={(replicas) => update({ replicas })} />
    <Range label="Cache-hit target (%)" value={data.cache} min={0} max={90} step={5} onChange={(cache) => update({ cache })} />
  </div><div className="hub-lab-output">
    <p>{[
      "Clients generate the selected arrival rate each second.",
      "Cache hits finish immediately in this model. The balancer sends misses to the available backend capacity.",
      "Each replica can complete 30 requests each second.",
      "Requests beyond service capacity remain queued. Earlier requests are serviced first.",
    ][step]}</p>
    <div className="hub-lab-controls"><button type="button" className="ui-button ui-button--outline" onClick={advance}>Advance one second</button><button type="button" className="ui-button ui-button--outline" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button></div>
    <dl className="hub-metrics">
      <div><dt>Simulated time</dt><dd>{data.second} s</dd></div>
      <div><dt>Throughput last second</dt><dd>{data.hits + data.served} req/s</dd></div>
      <div><dt>Backend requests queued</dt><dd>{data.queue}</dd></div>
      <div><dt>Estimated queue wait</dt><dd>{(1000 * data.queue / (data.replicas * 30)).toFixed(0)} ms</dd></div>
    </dl>
    {data.second > 0 && <p>Last second: {data.hits} cache hits and {data.served} backend completions, out of {data.capacity} backend slots.</p>}
  </div></>;
}

const demos = {
  "rag-pipeline": Rag, "agent-workflow": Agent, "machine-learning": MachineLearning, "iot-communication": Iot,
  "neural-network": Neural, "vector-search": Vector, "system-design": System,
};

export default function LabRunner({ lab }) {
  const progress = useHubProgress().progress[lab.id];
  const stages = lab.slug === "machine-learning" && progress?.data?.mode === "classification"
    ? ["Inspect scores", "Apply threshold", "Read confusion matrix"] : labels[lab.slug];
  const step = Math.min(stages.length - 1, Math.max(0, progress?.step ?? 0));
  const data = { ...storage[lab.slug], ...progress?.data };
  const advance = useState(() => () => setProgress(lab.id, (state) => ({ ...state, data: tick({ ...storage[lab.slug], ...state.data }) })))[0];
  const Demo = demos[lab.slug];

  function update(patch) {
    setProgress(lab.id, (state) => ({ ...state, data: { ...state.data, ...patch } }));
  }

  function move(delta) {
    const next = step + delta;
    setProgress(lab.id, (previous) => {
      if (lab.slug !== "iot-communication" || delta < 0) return { ...previous, step: next };
      const current = { ...data };
      if (next === 1) current.sample = current.value;
      if (next === 3) current.lost = !current.connected;
      if (next === 5 && !current.lost) current.delivered = current.sample ?? current.value;
      return { ...previous, step: next, data: current };
    });
  }

  return <section className="hub-lab" aria-labelledby="lab-experiment">
    <h2 id="lab-experiment">Experiment</h2>
    <ol className="hub-lab-stages">{stages.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined}>{label}</li>)}</ol>
    <h3 aria-live="polite">Step {step + 1} of {stages.length} · {stages[step]}</h3>
    <Demo key={progress?.reset ?? 0} data={data} update={update} step={step} advance={advance} />
    <div className="hub-lab-controls">
      <button type="button" className="ui-button ui-button--outline" disabled={step === 0} onClick={() => move(-1)}><ChevronLeft size={16} aria-hidden="true" />Previous step</button>
      {step < stages.length - 1
        ? <button type="button" className="ui-button" onClick={() => move(1)}>Next step<ChevronRight size={16} aria-hidden="true" /></button>
        : <button type="button" className="ui-button" disabled={progress?.complete} onClick={() => setProgress(lab.id, (state) => ({ ...state, complete: true }))}>{progress?.complete ? "Lab completed" : "Mark lab complete"}</button>}
      {lab.slug === "iot-communication" && step === stages.length - 1 && <button type="button" className="ui-button ui-button--outline" onClick={() => setProgress(lab.id, (state) => ({ ...state, step: 0, data: { ...state.data, lost: false } }))}>Send another sample</button>}
      <button type="button" className="ui-button ui-button--outline" onClick={() => setProgress(lab.id, (state) => ({ reset: (state.reset ?? 0) + 1 }))}><RotateCcw size={16} aria-hidden="true" />Reset</button>
    </div>
    <p className="hub-local-note">Lab state is saved in this browser.</p>
  </section>;
}
