export const hub = "/learning-hub";

export const sections = [
  ["interactive-learning", "Interactive Learning", "Explore four handpicked visual courses on circuits, Arduino, networks and system design. Each opens at its original website."],
  ["cheat-sheets", "Cheat Sheets", "Look up syntax, compare technical concepts and copy worked examples across programming, AI, IoT and software engineering."],
  ["virtual-labs", "Virtual Labs", "Change inputs and step through seven browser-based experiments. Each lab explains its assumptions and connects them to a project."],
  ["roadmaps", "Learning Roadmaps", "Follow a sequence of prerequisites, exercises and projects across eight technology paths."],
  ["resources", "Developer Resources", "Search Shiksha Source lessons, curated interactive courses and official technical documentation in one place."],
  ["interview-preparation", "Interview Preparation", "Practise explaining your project, defending technical choices and demonstrating what happens when something fails."],
];

export const types = {
  interactive: "Interactive learning", sheet: "Cheat sheet", lab: "Virtual lab",
  roadmap: "Roadmap", docs: "Technical documentation",
};

export const sources = {
  python: ["Python tutorial", "https://docs.python.org/3/tutorial/"],
  js: ["MDN JavaScript guide", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"],
  ts: ["TypeScript handbook", "https://www.typescriptlang.org/docs/handbook/intro.html"],
  c: ["GNU C reference", "https://www.gnu.org/software/gnu-c-manual/gnu-c-manual.html"],
  sql: ["PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html"],
  index: ["PostgreSQL indexes", "https://www.postgresql.org/docs/current/indexes.html"],
  git: ["Git documentation", "https://git-scm.com/docs"],
  github: ["GitHub pull request docs", "https://docs.github.com/en/pull-requests"],
  linux: ["GNU Coreutils manual", "https://www.gnu.org/software/coreutils/manual/html_node/"],
  http: ["MDN HTTP reference", "https://developer.mozilla.org/en-US/docs/Web/HTTP"],
  dns: ["IETF DNS concepts", "https://www.rfc-editor.org/rfc/rfc1034"],
  cache: ["HTTP caching specification", "https://www.rfc-editor.org/rfc/rfc9111"],
  docker: ["Docker documentation", "https://docs.docker.com/get-started/"],
  numpy: ["NumPy user guide", "https://numpy.org/doc/stable/user/"],
  pandas: ["pandas user guide", "https://pandas.pydata.org/docs/user_guide/"],
  sklearn: ["scikit-learn user guide", "https://scikit-learn.org/stable/user_guide.html"],
  torch: ["PyTorch basics", "https://pytorch.org/tutorials/beginner/basics/intro.html"],
  vision: ["OpenCV Python tutorials", "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html"],
  llm: ["Hugging Face LLM course", "https://huggingface.co/learn/llm-course/chapter1/1"],
  vectors: ["pgvector documentation", "https://github.com/pgvector/pgvector"],
  langchain: ["LangChain overview", "https://docs.langchain.com/oss/python/langchain/overview"],
  langgraph: ["LangGraph overview", "https://docs.langchain.com/oss/python/langgraph/overview"],
  arduino: ["Arduino language reference", "https://docs.arduino.cc/language-reference/"],
  uno: ["Arduino Uno Rev3 reference", "https://docs.arduino.cc/hardware/uno-rev3/"],
  esp32: ["Espressif ESP32 documentation", "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/"],
  mqtt: ["OASIS MQTT 5.0 specification", "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html"],
  i2c: ["NXP I²C specification", "https://www.nxp.com/docs/en/user-guide/UM10204.pdf"],
  logic: ["TI Logic Guide", "https://www.ti.com/lit/sdyu001"],
};

export const externalCourses = [
  ["learn-arduino", "Learn Arduino", "iot", "Interactive 3D course", "Follow an Arduino Uno from its first LED circuit to inputs, sensor readings and motor control.", "https://learn-arduino-red.vercel.app/#project", ["Arduino Uno", "sensors", "motor", "breadboard"], "circuit"],
  ["protocol-explorer", "Protocol Explorer", "networking", "Interactive visual learning", "Follow packets as they move between devices and see where protocols enter the journey.", "https://protocol-explorer-alpha.vercel.app/", ["packets", "internet", "DNS", "protocols"], "network"],
  ["electronics-101", "Electronics 101", "electronics", "Interactive 3D course", "Start with RGB colour mixing, then explore the components and circuit behaviour behind the experiment.", "https://electronics-101-six.vercel.app/rgb", ["LED", "RGB", "resistors", "digital logic"], "rgb"],
  ["designed-to-scale", "Designed to Scale", "system-design", "Interactive course", "Step through animated diagrams on latency and throughput, then explore other system design concepts.", "https://designed-to-scale.vercel.app/#/latency-throughput/6", ["latency", "throughput", "system design"], "scale"],
].map(([id, title, area, format, description, url, tags, art]) => ({ id, title, area, type: "interactive", format, description, url, tags, art,
  creatorName: "Dilum Sanjaya", creatorUrl: "https://x.com/DilumSanjaya",
  difficulty: id === "designed-to-scale" ? "Beginner" : null,
  licenseStatus: null, embeddingAllowed: false, lastVerifiedAt: "2026-11-27",
  featured: true, published: true,
}));

export const labs = [
  ["rag-pipeline", "RAG Pipeline Visualiser", "rag", "Follow a question from document ingestion through retrieval and a simulated answer.", "Explain why chunk boundaries and retrieval count change which evidence reaches an answer.", "A production retriever embeds passages and ranks them using a similarity measure. Here, token overlap gives you an inspectable ranking and a template shows where a real model would generate an answer.", "Create a question-answering tool for a project handbook and inspect which policy passage supports each answer.", "rag", "rag"],
  ["agent-workflow", "AI Agent Workflow Visualiser", "langchain", "Advance an agent from a request to a tool result and a grounded response.", "Identify the distinction between selecting a tool, executing it and validating its output.", "The choices here run against a fixed sample catalogue. Tools in a production workflow must validate inputs, limit side effects and return enough context to diagnose errors.", "Demonstrate how a campus-event assistant responds when its calendar lookup is unavailable.", "langchain-agents", "agent"],
  ["machine-learning", "Machine Learning Playground", "ai-ml", "Compare fitted lines, decision thresholds and what overfitting looks like on held-out data.", "Use held-out error and a confusion matrix to explain model behaviour.", "Fit a line using training samples, then compare it with a polynomial through all training points. In classification mode, move the threshold and watch the four outcomes change.", "Measure a student performance model on learners it has never seen.", "ml-evaluation", "plot"],
  ["iot-communication", "IoT Communication Visualiser", "iot", "Trace simulated sensor data from a device to a dashboard and interrupt the connection.", "Explain which data survives a network outage and where an end-to-end reading can be lost.", "Each step represents one stage of a simplified telemetry system. A failed link stops the current sample, while the dashboard keeps the previous successfully delivered value.", "Prototype a room temperature dashboard with timestamps and a stale-reading indicator.", "arduino", "circuit"],
  ["neural-network", "Neural Network Visualiser", "ai-ml", "Adjust inputs and weights and calculate the activation at every node.", "Compute a forward pass and explain how activation changes the same weighted sum.", "Each hidden node computes a weighted sum and bias, then applies the selected activation. The output layer combines the two activations with a linear readout.", "Check tensor shapes and a manually computed forward pass before training a classifier.", "pytorch", "network"],
  ["vector-search", "Vector Search Playground", "rag", "Move a two-dimensional query vector and rank neighbours by cosine similarity.", "Explain why cosine similarity can put points with different magnitudes at the same rank.", "Cosine similarity divides the dot product by the product of the vector norms. These are hand-selected coordinates. Production embeddings are learned representations with many more dimensions.", "Compare a semantic search demo against a small labelled relevance set.", "embeddings", "plot"],
  ["system-design", "System Design Playground", "system-design", "Adjust load, replicas and cache behaviour to observe request queues.", "Connect request rate, service capacity and backlog to throughput and latency.", "This deterministic one-second model uses an idealised load balancer and fixed work budgets. Queue growth is exact for the displayed model. Estimated wait uses queued requests divided by current service capacity.", "Estimate whether caching common catalogue queries helps a peak-traffic deployment.", "system-design", "scale"],
].map(([id, title, area, description, objective, concept, application, sheet, art]) => ({
  id: `lab-${id}`, slug: id, title, area, description, objective, concept, application, sheet, art, type: "lab",
  path: `${hub}/virtual-labs/${id}`, tags: [sheet, art],
}));
