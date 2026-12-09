# Interactive labs

Each lab provides an objective, concept explanation, adjustable controls, a step indicator, navigation and reset. Finishing the final step lets the learner mark the lab complete. Lab state is per browser. Experiments use fixed fixtures and local calculations.

| Lab | Model and controls | Checkable outcome |
| --- | --- | --- |
| RAG Pipeline Visualiser | Edit a document and query, choose words per chunk and top-k, and step through evidence selection | Unique term overlap ranks passages. The top passage is quoted as a simulated result |
| AI Agent Workflow Visualiser | Choose one of two requests, simulate a tool timeout, inspect routing and execution | The response uses a fixture on success and abstains on timeout |
| Machine Learning Playground | Select regression, polynomial interpolation or binary classification. Set a classification threshold | Least squares and Lagrange interpolation produce MAE. Fixed labelled scores produce a confusion matrix |
| IoT Communication Visualiser | Change the temperature and network state, then advance a sample | An interrupted transmission leaves the last delivered dashboard reading visible |
| Neural Network Visualiser | Adjust two inputs, a weight and ReLU or sigmoid | The display shows weighted sums, hidden activations and a linear output |
| Vector Search Playground | Move the query in two dimensions and choose top-k | Cosine similarity ranks five examples. A zero query reports undefined similarity |
| System Design Playground | Change traffic, replica count and cache hit target. Advance by a second or play and pause | The queue grows by arrivals minus cache hits and service completions |

In RAG, the representation and storage steps explain where learned embeddings and a vector index fit. The ranking uses inspectable term overlap and the final text is a fixed template. In the agent simulation the tools are fixtures. The IoT lab models one sample and drops disconnected transmissions. The system design simulation assumes ideal balancing and 30 backend requests per second per replica. Cache hits finish in the same tick and estimated queue wait uses the current service capacity.

Math and fixtures live in `labMath.js`. `LabRunner.jsx` renders the experiment controls and applies local state transitions. A real model, broker or device would need its own authenticated integration.
