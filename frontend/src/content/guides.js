const retrievalDocs = ["LangChain retrieval documentation", "https://docs.langchain.com/oss/python/deepagents/retrieval"];
const graphDocs = ["LangGraph overview", "https://docs.langchain.com/oss/python/langgraph/overview"];

export const guides = [
  {
    slug: "what-is-rag", title: "What is RAG? A practical guide for students", related: ["rag", "llm"],
    description: "Learn how retrieval-augmented generation works, when to use it and how to test a document question-answering prototype.",
    sections: [
      ["Retrieve evidence before generating an answer", "A RAG system searches an external collection for relevant passages, then gives them to a language model together with the question. For a lab handbook assistant, the collection might be a few approved public documents. A plain text search is a useful baseline before adding embeddings."],
      ["Build a small, traceable pipeline", "Extract text and keep its document title and page or section identifier. Try splitting at headings before slicing every document at a fixed character count. Index the chunks with keyword search, embeddings or both. Retrieve a few passages and ask the model to answer with the included source IDs. Generate the clickable references from the stored metadata."],
      ["Evaluate retrieval and generation separately", "Write questions with annotated reference passages and include questions the collection cannot answer. First check whether the expected passages arrive in the top results. Then judge whether the answer follows those passages, cites them correctly and abstains when needed. Use the failures to decide whether to change parsing, chunking, retrieval or the prompt."],
      ["When RAG is a good fit", "Use retrieval when answers depend on changing or domain-specific documents. Fine-tuning can change how a model behaves on a task, but it does not provide a current, inspectable source at request time. Begin with retrieval when source provenance is central to the task."],
    ],
    sources: [retrievalDocs], project: "rag-based-document-question-answering",
  },
  {
    slug: "choose-a-final-year-engineering-project", title: "How to choose a final-year engineering project", related: ["final-year", "mini"],
    description: "Compare project scope, available data, equipment and evaluation before you commit to a capstone.",
    sections: [
      ["Start with the demonstration", "Write one sentence describing what the audience should see. A soil monitoring project could demonstrate a repeatable sensor reading, a fitted calibration curve and a dashboard that flags missing data. This is easier to evaluate than a broad goal such as making a farm smarter."],
      ["Compare projects against actual constraints", "For each idea, note data access, hardware and replacement costs, your team's skills, the institution's requirements and the time needed for setup. Eliminate ideas that depend on access you cannot secure. Prefer an idea that provides a useful result in a small first prototype."],
      ["Set an evidence milestone before adding features", "For an ML project, record the dataset source, split strategy and a simple baseline. For a web app, test one user journey all the way to stored data. For an IoT prototype, measure repeatability on the bench before adding wireless connectivity."],
      ["Keep a project record your team can explain", "Track who built and reviewed each part, the design decisions, where data came from and what failed. Use the record when demonstrating the project, and follow your institution's rules on citations, external help and disclosure."],
    ],
    sources: [["scikit-learn model evaluation guide", "https://scikit-learn.org/stable/modules/model_evaluation.html"]], project: "smart-agriculture-monitoring",
  },
  {
    slug: "arduino-vs-esp32", title: "Arduino or ESP32 for your IoT project?", related: ["iot", "mini"],
    description: "Choose a board for a student sensor project using connectivity, voltage, power, and library support as practical criteria.",
    sections: [
      ["Decide whether the board needs Wi-Fi", "Arduino is a board and software ecosystem with many models. A classic Uno works well for a USB-connected, single-sensor exercise. Many ESP32 boards have integrated wireless networking, which makes a connected dashboard practical without a separate networking module. Some Arduino boards also have built-in networking."],
      ["Read the exact board and sensor specifications", "Check the voltage of the GPIO pins, the board's input power limits and the sensor's interface. A sensor module sold under the same name can have different breakout electronics. Confirm whether the sensor needs a separate regulated supply or level shifting."],
      ["Build in three short stages", "First record stable readings over USB. Next send timestamps and readings to a local endpoint on a controlled network. Finally disconnect the device and watch how it recovers. Compare samples from the serial log with the dashboard to detect lost or duplicated readings."],
      ["Choose based on the test you want to run", "For a calibration experiment, the easiest board to wire and debug may be the best choice. If the demonstration needs a battery or wireless updates, estimate power draw from measurements and test reconnect time under realistic conditions."],
    ],
    sources: [["Arduino Uno R3 hardware documentation", "https://docs.arduino.cc/hardware/uno-rev3/"], ["Espressif ESP32 getting started documentation", "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/index.html"]], project: "smart-agriculture-monitoring",
  },
  {
    slug: "langchain-vs-langgraph", title: "LangChain vs LangGraph for student AI projects", related: ["ai-agent", "llm"],
    description: "Decide when a simple LangChain integration is enough and when explicit LangGraph state and transitions can help.",
    sections: [
      ["Use the simplest control flow you can test", "LangChain provides integrations for model calls, retrieval and tools. LangGraph models execution as state that moves through steps. A one-step writing helper probably needs a model call and output validation. A research workflow with retries, review and intermediate evidence can benefit from explicit state."],
      ["Draw the state before connecting a model", "For a read-only research assistant, define the question, retrieved excerpts, draft and review decision. Give each step a small job with a typed input and output. A diagram of allowed transitions makes it easier to see which loops need an exit condition."],
      ["Test the workflow with deterministic examples", "When testing control flow, start with a fixed collection and known tool responses. Check that a missing tool response stops with an explanation, that retries are limited and that rejected drafts are never published automatically."],
      ["Add autonomy only where the examples justify it", "Compare the graph with a fixed sequence on a set of questions. Track source coverage, unsupported claims and time. If the simpler approach works just as well, keep it and document when branching would become useful."],
    ],
    sources: [graphDocs, ["LangChain overview", "https://docs.langchain.com/oss/python/langchain/overview"]], project: "multi-agent-research-assistant",
  },
];

export const guidePath = (slug) => `/blog/${slug}`;
export const guideBySlug = Object.fromEntries(guides.map((guide) => [guide.slug, guide]));
export const guideDate = "2026-11-27";
