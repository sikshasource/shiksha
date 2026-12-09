export function rankedChunks(text, size, query, count) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const chunks = Array.from({ length: Math.ceil(words.length / size) }, (_, index) => ({
    id: index + 1, text: words.slice(index * size, (index + 1) * size).join(" "),
  }));
  const tokens = (input) => new Set(input.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
  const terms = tokens(query);
  const ranked = chunks.map((chunk) => ({ ...chunk, score: [...tokens(chunk.text)].filter((word) => terms.has(word)).length }));
  return { chunks, hits: ranked.filter(({ score }) => score > 0).sort((a, b) => b.score - a.score || a.id - b.id).slice(0, count) };
}

export const training = [[0, 1.4], [1, 2.9], [2, 2.5], [3, 4.8], [4, 4.3]];
export const testing = [[0.5, 1.65], [1.5, 2.75], [2.5, 3.45], [3.5, 4.2]];
const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
export function regression(flexible) {
  if (flexible) return (x) => training.reduce((sum, [xi, yi], i) => (
    sum + yi * training.reduce((term, [xj], j) => j === i ? term : term * (x - xj) / (xi - xj), 1)
  ), 0);
  const xMean = mean(training.map(([x]) => x));
  const yMean = mean(training.map(([, y]) => y));
  const slope = mean(training.map(([x, y]) => (x - xMean) * (y - yMean))) / mean(training.map(([x]) => (x - xMean) ** 2));
  return (x) => yMean + slope * (x - xMean);
}

export const mae = (samples, predict) => mean(samples.map(([x, actual]) => Math.abs(predict(x) - actual)));

export const classification = [[0.08, 0], [0.18, 0], [0.29, 1], [0.43, 0], [0.56, 1], [0.65, 0], [0.79, 1], [0.94, 1]];
export function confusion(threshold) {
  const counts = { tp: 0, fp: 0, tn: 0, fn: 0 };
  for (const [score, actual] of classification) {
    const predicted = score >= threshold;
    const key = actual ? (predicted ? "tp" : "fn") : (predicted ? "fp" : "tn");
    counts[key]++;
  }
  return counts;
}

export function forward({ x, y, weight, activation }) {
  const activate = activation === "sigmoid" ? (value) => 1 / (1 + Math.exp(-value)) : (value) => Math.max(0, value);
  const sums = [x * weight - 0.5 * y + 0.1, 0.25 * x + 0.75 * y - 0.3];
  const hidden = sums.map(activate);
  return { sums, hidden, output: 0.8 * hidden[0] - 0.4 * hidden[1] + 0.2 };
}

export const vectors = [
  ["Circuit", 3, 1], ["Electronic signal", 2, 1], ["Network packet", -1, 3], ["Storage", -3, 0], ["Power supply", 2, -2],
];
export function cosineRanking(x, y) {
  const norm = Math.hypot(x, y);
  return norm ? vectors.map(([label, a, b]) => [label, (x * a + y * b) / (norm * Math.hypot(a, b))]).sort((a, b) => b[1] - a[1]) : [];
}

export function tick(state) {
  const capacity = state.replicas * 30;
  const hits = Math.floor(state.arrivals * state.cache / 100);
  const available = state.queue + state.arrivals - hits;
  const served = Math.min(available, capacity);
  return { ...state, second: state.second + 1, queue: available - served, hits, served, capacity };
}
