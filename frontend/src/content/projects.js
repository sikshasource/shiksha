import { projectsByDomain } from "./projectsByDomain.js";
import { projectsByDegree } from "./projectsByDegree.js";
import { projectsByTechnology } from "./projectsByTechnology.js";

export const projectPath = (slug) => `/projects/${slug}`;
const slugify = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const examples = [
  {
    slug: "mock-interview-platform", title: "Mock Interview Platform", topic: "full-stack",
    description: "A web interface for scheduling and reviewing practice interviews.",
    image: "mock-interview", alt: "Home screen of the mock interview platform", stack: ["MERN"],
    problem: "Students need a way to organise practice sessions and revisit previous interviews.",
    approach: "The supplied interface preview shows distinct entry points for scheduling, interview history and practice resources. For a similar build, begin with the scheduling and review flow.",
    requirements: "Browser and a MERN development environment for a comparable implementation. Define participant access and scheduling rules before connecting a database.",
    steps: ["Session request", "Schedule and confirm", "Review interview history"],
    evaluation: "As a learning exercise, test overlapping time slots, a missing booking and the way participants see scheduled sessions.",
    limits: "The screenshots establish the visible interface. They do not establish live video, AI scoring, source availability or production deployment.",
    skills: "Model session state and connect a user-facing scheduling workflow to stored records.",
  },
  {
    slug: "disease-prediction-system", title: "Disease Prediction System", topic: "ai-ml",
    description: "An academic machine learning project with a dashboard of condition frequencies.",
    image: "disease-prediction", alt: "Chart of condition frequencies in the academic disease prediction project", stack: ["Python"],
    problem: "An educational exercise can use labelled historical records to explore a classification pipeline and its limits.",
    approach: "The supplied interface shows a frequency chart. For a similar exercise, use documented synthetic or open data, separate the evaluation set before preprocessing and compare a simple baseline to your model.",
    requirements: "A local Python environment and a dataset with documented provenance, labels and permitted use.",
    steps: ["Document permitted data", "Prepare and split records", "Train and test a baseline", "Present errors and limitations"],
    evaluation: "Report per-class precision and recall, plus a confusion matrix. Check for leakage and note who the dataset represents.",
    limits: "The chart is evidence of an academic interface, not clinical validation. Use the project for learning and exclude medical decisions.",
    skills: "Split data correctly, compare classifications and communicate what a model can and cannot measure.",
  },
  {
    slug: "ad-conversion-analytics-system", title: "Ad Conversion Analytics System", topic: "full-stack",
    description: "A dashboard example showing ad campaign return, conversions and event distribution.",
    image: "ad-analytics",
    gallery: [
      { src: "/Images/previews/ad-analytics-clicks.webp", alt: "Campaign clicks and conversions comparison", width: 774, height: 493 },
      { src: "/Images/previews/ad-analytics-events.webp", alt: "Distribution of impressions, clicks and conversions", width: 782, height: 507 },
    ],
    alt: "Campaign return on investment chart from the ad analytics dashboard", stack: [],
    problem: "Campaign reports are difficult to compare when clicks, conversions and spending have different definitions.",
    approach: "The supplied screenshots show charts grouped by campaign and event type. A similar learning project can start with a local CSV before adding an API and web dashboard.",
    requirements: "A sample dataset with campaign identifiers, event definitions and timestamps. Use anonymised or synthetic records for a prototype.",
    steps: ["Define events", "Aggregate by campaign", "Visualise comparisons"],
    evaluation: "Reconcile chart totals with the input, test missing spending values and document how return on investment is calculated.",
    limits: "The available material establishes the chart views. Advertising integrations and real-time behaviour are unverified.",
    skills: "Create reliable aggregations, handle missing values and design readable data views.",
  },
];

const ideas = [
  ["ai-resume-and-job-description-analyzer","AI Resume and Job Description Analyzer","llm","Compare a résumé with a job description and show source text for each suggested gap.",["Python","LLM API","JSON Schema"],"Applicants need a way to compare how their experience matches a posting.","Use a structured output that pairs every observation with an excerpt from one of the two documents.","Public sample résumés and job descriptions. Use anonymised inputs and a model runtime.",["Extract text","Compare skills and evidence","Return structured feedback"],"Check false skill matches and unsupported suggestions against manually labelled examples.","The tool cannot predict interviews or reliably score applicants.","Build structured model outputs and validate evidence."],
  ["rag-based-document-question-answering","RAG-Based Document Question Answering","rag","Ask questions about an approved document collection and get answers with source references.",["Python","Embeddings","Vector store","LLM"],"Readers need to find precise answers without reading a whole handbook.","Parse public documents, keep document and page identifiers, chunk text and embed each passage. Store vectors, retrieve passages and optionally rerank results. Build a prompt from the question and retrieved evidence, then generate a cited answer or abstain.","Public PDFs or text files, a parser, embeddings, a vector store and an approved LLM runtime.",["Ingest and parse","Chunk and embed","Store and retrieve","Optional reranking","Generate with sources","Evaluate"],"Create answerable and unanswerable test questions. Measure retrieval hits, citation correctness and whether the answer follows the cited evidence.","Restrict sources to documents you may process, redact personal information and treat document text as untrusted input. Retrieval can miss or misinterpret relevant material.","Compare chunking and retrieval settings and test how citations affect trust."],
  ["ai-knowledge-base-assistant","AI Knowledge Base Assistant","rag","Build a searchable lab reference with source links and document revision labels.",["Text indexing","Embeddings","Web interface"],"A lab may have several versions of the same instructions, which makes it hard to find the current one.","Assign revision, owner and date metadata to each indexed document. Retrieve passages from the appropriate revision before generating a response.","A small set of open or teacher-provided documents with edition metadata.",["Label versions","Index passages","Filter by revision","Answer with links"],"Test queries where two editions disagree and check that old documents are clearly labelled.","Results depend on the source collection and its maintenance. Avoid restricted handbooks or personal records.","Design metadata filters and detect stale source material."],
  ["multi-agent-research-assistant","Multi-Agent Research Assistant","ai-agent","Compare a simple research workflow with separate, bounded evidence and summary steps.",["LangGraph","Typed state","Read-only tools"],"A research summary can mix unsupported statements with trustworthy sources.","Use separate read-only evidence collection and drafting steps over an approved source set. Introduce a review node, explicit state, and a maximum number of tool calls.","A controlled document collection and a runtime for graph workflows.",["Plan a query","Collect evidence","Draft summary","Review citations"],"Compare the workflow to a one-step baseline on source coverage, unsupported claims and execution time.","Keep tools read-only and require human approval before sharing results.","Model graph state, bounded execution and review checkpoints."],
  ["ai-interview-preparation-platform","AI Interview Preparation Platform","llm","Generate practice questions and give feedback against a visible rubric.",["Web framework","LLM API","Evaluation rubric"],"Learners need feedback on the clarity and technical depth of interview responses.","Choose a role and a fixed topic list. Generate questions, accept text answers and return rubric-based feedback with an example of a stronger explanation.","A web interface, sample interview prompts and consented or synthetic answers.",["Choose a topic","Generate a question","Assess an answer","Review the rubric"],"Check whether the model follows the rubric and offers consistent feedback on equivalent answers.","Feedback is practice guidance and should not predict hiring outcomes.","Design prompts and evaluate a user-facing scoring rubric."],
  ["machine-learning-fraud-detection","Machine Learning Fraud Detection","ai-ml","Compare rare-event baselines and explain the trade-off between missed fraud and false alerts.",["Python","pandas","scikit-learn"],"Fraud labels are rare, so overall accuracy can hide a model that never raises an alert.","Use a public or synthetic transaction dataset, split chronologically, build a baseline and compare threshold choices on validation data.","A dataset with timestamps, transaction features and confirmed outcome labels.",["Prepare time split","Train baseline","Choose threshold","Review alerts"],"Measure precision, recall and precision-recall AUC. Compare the costs of false alerts and missed cases.","Offline results may not carry across time or different transaction populations. Keep the demo separate from live decisions.","Train for imbalanced classification and explain trade-offs."],
  ["smart-agriculture-monitoring","Smart Agriculture Monitoring","iot","Track moisture trends and test how the sensor responds to different soil conditions.",["ESP32","Moisture sensor","MQTT or HTTP"],"Watering decisions can be inconsistent when moisture is checked irregularly.","Log readings from a compatible sensor on an ESP32. Send timestamped samples over Wi-Fi to a local dashboard, with a queue for short connection losses.","USB power, compatible low-voltage sensor, ESP32 and a Wi-Fi network. Calibrate against repeatable wet and dry samples.",["Measure moisture","Filter readings","Send samples","Show trends"],"Repeat measurements at different depths, test Wi-Fi loss and compare sampling intervals.","Soil type, sensor placement and drift affect readings. Avoid outdoor installation without appropriate protection.","Calibrate sensors, handle missing packets and visualise time-series measurements."],
  ["iot-driver-drowsiness-detection","IoT Driver Drowsiness Detection","iot","Demonstrate camera-based alert logic in controlled, stationary conditions.",["Camera","Raspberry Pi","OpenCV"],"A research demo can study how attention signals vary under lighting and camera changes.","Process consented prerecorded or staged frames locally. Estimate a simple eye-closure signal and publish only test events to a local dashboard.","Camera or sample frames, Raspberry Pi or laptop and stable USB power.",["Capture test frames","Estimate eye closure","Apply a duration threshold","Log events"],"Test changes in lighting, eyewear and camera position. Record false alerts and missed events.","A classroom prototype is unsuitable for vehicle safety or real driving decisions. Keep testing stationary and controlled.","Test image signals, device processing and event transmission."],
  ["intelligent-energy-monitoring","Intelligent Energy Monitoring","iot","Measure and visualise current and voltage for a safe low-voltage load.",["ESP32","Low-voltage current sensor","Local dashboard"],"Students need a way to relate changing device behaviour to energy measurements.","Sample voltage and current from a low-voltage bench circuit, compute power from the samples and calculate energy over time.","USB-powered ESP32, compatible rated sensor and a safe low-voltage DC load. Avoid mains wiring.",["Sample voltage and current","Calculate power","Aggregate energy","Display readings"],"Compare readings at several loads against an appropriate reference meter and document measurement uncertainty.","Sample timing and sensor resolution affect the estimate. The prototype is unsuitable for billing or mains deployment.","Understand measurement sampling, calibration and energy aggregation."],
  ["ai-object-detection","AI-Based Object Detection","computer-vision","Locate objects in a small, controlled image collection and inspect failure cases.",["Python","OpenCV","PyTorch"],"Image labels alone do not indicate where several objects appear in a scene.","Choose a small set of objects, annotate bounding boxes and evaluate a pretrained baseline or compact fine-tuned detector.","Permission-cleared images, labels and a local inference runtime.",["Collect scenes","Label objects","Run inference","Review errors"],"Report per-class detection quality at a stated overlap threshold and compare performance under different lighting.","Performance drops on objects, scenes or viewpoints outside the evaluation set.","Distinguish detection from classification and interpret localisation errors."],
  ["smart-attendance-management","Smart Attendance Management","full-stack","Prototype consent-aware attendance recording with an auditable correction workflow.",["Web framework","Database","Time-limited QR codes"],"Attendance corrections can be hard to audit when records are manually overwritten.","Create time-limited check-in codes and a correction request flow. Record changed entries along with who changed them and why.","Local database, example classroom data and a browser. Use synthetic records for testing.",["Issue check-in code","Validate attendance","Record correction","Review audit trail"],"Test expired tokens, duplicate check-ins and access boundaries for students and staff.","Codes can be shared and the system cannot establish identity by itself. Check school policy before handling live records.","Model access roles, record history and design reliable form feedback."],
  ["ai-academic-research-assistant","AI Academic Research Assistant","rag","Help students locate and compare passages from openly licensed research material.",["Document parsing","Hybrid search","LLM"],"Finding relevant passages across several papers takes time, and generated references can be unreliable.","Index permitted papers with author and section metadata. Retrieve by keyword and embeddings, then generate a comparison that links each claim to its supporting passage.","A small licensed/open corpus, document parser and a retrieval/evaluation notebook.",["Identify licensed sources","Index passages","Retrieve and compare","Check citations"],"Confirm cited passages support the stated claims. Test ambiguous questions and missing evidence.","This tool can guide reading. Students should verify the original papers and follow their institution’s disclosure rules.","Work with mixed retrieval and trace generated comparisons to original sources."],
].map(([slug, title, topic, description, stack, problem, approach, requirements, steps, evaluation, limits, skills]) => ({
  slug, title, topic, description, stack, problem, approach, requirements, steps, evaluation, limits, skills, status: "Proposed project idea",
}));

export const detailedProjects = [
  ...examples.map((project) => ({ ...project, status: "Repository example" })),
  ...ideas,
];

export const featuredProjects = [detailedProjects[0], ideas[1], ideas[6], detailedProjects[2], ideas[3], ideas[5]];

const topicForRecord = (record) => {
  if (/traffic/i.test(record.title)) return "iot";
  if (/face recognition/i.test(record.title)) return "computer-vision";
  if (/chatbot|resume analyzer|artificial intelligence/i.test(`${record.title} ${record.domain}`)) return "ai-ml";
  if (record.technology === "Python") return "ai-ml";
  if (/security|encryption|intrusion|password/i.test(record.title)) return null;
  if (record.domain === "Web Development" || record.type === "Web Application" || ["MERN", "Node.js"].includes(record.technology)) return "full-stack";
  return null;
};

const catalogueRecords = new Map();
for (const record of [...projectsByDomain, ...projectsByDegree, ...projectsByTechnology]) {
  const slug = slugify(record.title);
  const prior = catalogueRecords.get(slug);
  const current = prior ?? { slug, title: record.title, description: record.description, status: "Catalogue listing", topic: topicForRecord(record), degrees: [], stack: [] };
  if (record.degree && !current.degrees.includes(record.degree)) current.degrees.push(record.degree);
  if (record.technology && !current.stack.includes(record.technology)) current.stack.push(record.technology);
  current.difficulty ??= record.level;
  current.type ??= record.type;
  catalogueRecords.set(slug, current);
}
for (const project of detailedProjects) {
  const existing = catalogueRecords.get(project.slug);
  catalogueRecords.set(project.slug, { ...existing, ...project, degrees: existing?.degrees ?? [] });
}
export const projectCatalogue = [...catalogueRecords.values()];
export const detailBySlug = Object.fromEntries(detailedProjects.map((project) => [project.slug, project]));
