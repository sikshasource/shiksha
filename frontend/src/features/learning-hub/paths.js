import { hub } from "./catalog.js";

const paths = [
  ["ai-ml", "AI and Machine Learning", "AI and Machine Learning Developer", "Working knowledge of Python lists and functions, means and basic graphs.", "ai-ml", ["python", "ml-evaluation", "pytorch"], ["sklearn", "torch"],
    ["Prepare a dataset", "Load a table, check units and missing values, and keep a held-out split.", "Predict temperature from a synthetic table with a mean baseline."],
    ["Compare supervised models", "Measure meaningful errors for a linear model and a tree against the same baseline.", "Explain one example where each model makes a large error."],
    ["Investigate generalisation", "Use cross-validation on training data, keep preprocessing inside the pipeline and inspect failure slices.", "Report held-out error and two examples where the model should abstain."]],
  ["generative-ai", "Generative AI", "Generative AI Developer", "Basic Python, JSON and HTTP requests.", "llm", ["llm", "rag", "langchain-agents"], ["llm", "langchain"],
    ["Define a generation task", "Separate the instruction, example, input and response contract.", "Generate three short summaries and check factual coverage."],
    ["Add grounding", "Give the generator source passages and ask it to return evidence identifiers.", "Test supported and unanswerable questions on a campus guide."],
    ["Evaluate outputs", "Validate structure and measure groundedness on fixed test cases. Set a latency and cost budget.", "Compare two prompts on the same examples and record failure categories."]],
  ["llm", "Large Language Models", "LLM Application Developer", "Basic JavaScript or Python and a small API client.", "llm", ["llm", "embeddings", "http-rest"], ["llm", "http"],
    ["Understand tokens", "Compare token counts for a paragraph, a code block and text in a second language.", "Calculate how much space remains for retrieved passages and output."],
    ["Validate model output", "Parse responses at the boundary and handle timeouts and malformed JSON.", "Wrap a response in a typed result with an explicit error branch."],
    ["Operate with limits", "Record completion latency, cap retries and avoid logging sensitive prompt contents.", "Demonstrate a timeout and a safe retry in a student FAQ app."]],
  ["rag", "Retrieval-Augmented Generation", "RAG Developer", "Python functions, file reading and a small set of question-answer pairs.", "rag", ["rag", "embeddings", "llm"], ["vectors", "langchain"],
    ["Prepare passages", "Split a handbook into chunks with stable source and position identifiers.", "Try two chunk sizes and identify which text spans lose their context."],
    ["Retrieve and compare", "Compare lexical ranking and vector ranking against labelled relevant passages.", "Measure recall@3 and inspect one missed synonym."],
    ["Ground the answer", "Build a prompt from retrieved passages and verify the answer references a supporting passage.", "Add outdated and conflicting policies to a test set and specify when to abstain."]],
  ["langchain", "LangChain and AI Agents", "LangChain and AI Agent Developer", "Python functions, type hints and familiarity with JSON responses.", "ai-agent", ["langchain-agents", "llm", "rag"], ["langchain", "langgraph"],
    ["Write a bounded tool", "Start with one narrow read-only operation and test its inputs separately.", "Return lab hours for one supported day and a predictable unknown result."],
    ["Map the workflow", "Define state, tool routing, error and termination paths before adding orchestration.", "Draw the transition when the tool returns an empty result."],
    ["Test orchestration", "Validate arguments, bound execution steps and inspect traces with synthetic data.", "Add a human review transition before an action with a side effect."]],
  ["iot", "Arduino and IoT", "IoT and Embedded Systems Developer", "Basic C syntax and a board-specific pinout. Check voltage and current constraints before wiring.", "iot", ["arduino", "electronics", "iot-protocols"], ["uno", "esp32", "mqtt"],
    ["Read and control pins", "Identify power and ground, choose a current-limiting resistor and blink an LED.", "Read a potentiometer and change LED duty cycle."],
    ["Send sensor data", "Sample a sensor with units and timestamps and publish a message to a test broker.", "Turn off the connection and see whether the dashboard marks old readings stale."],
    ["Design for failures", "Decide how to deal with retries, duplicate messages, storage and reconnection.", "Measure dropped readings for a controlled outage and document the result."]],
  ["full-stack", "Full Stack Development", "Full Stack Developer", "Programming basics, a terminal and a browser development console.", "full-stack", ["javascript", "sql", "http-rest", "docker"], ["js", "sql", "docker"],
    ["Build the interface", "Create a semantic form with keyboard navigation, meaningful labels and visible errors.", "Render a task list that handles empty and failed responses."],
    ["Connect an API and database", "Choose resource endpoints, validate fields on the server and add a schema constraint.", "Return a conflict when two records use the same unique ID."],
    ["Package and measure", "Run the app in a container, inspect logs and compare an indexed query with the original.", "Demonstrate a working client, broken request and healthy recovery."]],
  ["system-design", "System Design", "System Design Fundamentals", "HTTP basics and familiarity with a simple database-backed app.", "full-stack", ["system-design", "networking", "sql"], ["http", "cache", "index"],
    ["Draw the request path", "Include client, application and data store, and identify components that can wait on one another.", "Trace a catalogue read through all three layers."],
    ["Estimate capacity", "Choose units and compare arrival and service rates. Record a freshness target before adding cache.", "Calculate queue growth when 80 requests arrive each second and 60 finish."],
    ["Plan for failure", "Set queue limits and timeouts and decide what the client sees when capacity is exhausted.", "Compare measured median and tail latency across a baseline and one change."]],
];

export const roadmaps = paths.map(([area, name, title, prerequisite, project, sheets, docs, ...steps]) => ({
  id: `roadmap-${area}`, area, name, title, description: steps.map(([step]) => step).join(". ") + ".",
  prerequisite, project, sheets, docs, steps, type: "roadmap", path: `${hub}/roadmaps/${area}`,
  tags: [...sheets, "beginner", "intermediate", "advanced"], art: "scale",
}));

const extra = [
  ["electronics", "Electronics", "iot", ["electronics", "arduino"], ["logic", "uno"],
    ["Follow the current", "Draw the full current path and label voltage across each component.", "Calculate the current through a 330 Ω resistor when 3 V appears across it."],
    ["Connect circuits and code", "Pick a safe input threshold and give the digital input a defined idle state.", "Compare a floating button input with a pull-up and ground switch."],
    ["Verify the result", "Use the device datasheet to check current, voltage and wiring before applying power.", "Measure LED current indirectly from the voltage across the series resistor."]],
  ["networking", "Computer Networking", "full-stack", ["networking", "http-rest"], ["dns", "http"],
    ["Resolve the name", "Follow the records needed to translate a hostname into an address.", "Compare A and AAAA records for a test domain."],
    ["Trace transport and TLS", "Identify connection setup, security handshake and application response in a request.", "Inspect browser request timing and explain which timings overlap."],
    ["Diagnose one layer at a time", "Compare name resolution, connection failures and HTTP response codes.", "Write a short runbook for a catalogue API whose hostname resolves but will not accept connections."]],
  ["ai-agents", "AI Agents", "ai-agent", ["langchain-agents", "llm"], ["langchain", "langgraph"],
    ["Define the action boundary", "Distinguish state, tool calls and their effects.", "List actions a campus assistant can perform and actions that require review."],
    ["Inspect a trace", "Record which tool was selected, its arguments and returned status.", "Compare a valid lookup with a missing record."],
    ["Test termination", "Add an explicit stop condition and time budget.", "Run cases in which a tool errors, succeeds or returns an ambiguous answer."]],
].map(([area, name, project, sheets, docs, ...steps]) => ({ area, name, project, sheets, docs, steps }));

export const areas = [...roadmaps, ...extra].map(({ area, name, project, sheets, docs, steps, prerequisite }) => ({
  id: area, title: name, project, sheets, docs, steps, prerequisite,
  description: `Learn ${name} through practical exercises. ${steps[0][1]}`,
  path: `${hub}/${area}`,
}));
export const areaById = Object.fromEntries(areas.map((area) => [area.id, area]));
