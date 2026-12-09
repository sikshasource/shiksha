import React, { useState } from "react";
import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
import { Search, Copy, Check, Terminal, Code2, Database, Server } from "lucide-react";

const cheatData = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      {
        title: "HTML",
        color: "bg-orange-100 text-orange-700 border-orange-200",
        points: [
          { code: "<h1>Heading</h1>", desc: "Defines a main heading." },
          { code: "<p>Paragraph</p>", desc: "Used to write text content." },
          { code: "<a href='#'>Link</a>", desc: "Creates clickable links." },
          { code: "<img src='' />", desc: "Displays an image." },
          { code: "<form><input /></form>", desc: "Collects user input." },
        ],
      },
      {
        title: "CSS",
        color: "bg-blue-100 text-blue-700 border-blue-200",
        points: [
          { code: "display: flex;", desc: "Flexible layout." },
          { code: "justify-content: center;", desc: "Horizontal align." },
          { code: "align-items: center;", desc: "Vertical align." },
          { code: "position: absolute;", desc: "Free positioning." },
          { code: "margin: 10px;", desc: "Outer spacing." },
        ],
      },
      {
        title: "JavaScript",
        color: "bg-yellow-100 text-yellow-700 border-yellow-200",
        points: [
          { code: "let x = 10;", desc: "Variable declaration." },
          { code: "const arr = [1,2,3];", desc: "Array creation." },
          { code: "arr.map()", desc: "Loop through array." },
          { code: "fetch('/api')", desc: "API call." },
          { code: "console.log()", desc: "Debug output." },
        ],
      },
      {
        title: "React",
        color: "bg-cyan-100 text-cyan-700 border-cyan-200",
        points: [
          { code: "useState()", desc: "State management." },
          { code: "useEffect()", desc: "Side effects." },
          { code: "props", desc: "Data passing." },
          { code: "onClick={}", desc: "Event handling." },
          { code: "map()", desc: "Dynamic rendering." },
        ],
      },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    items: [
      {
        title: "Node.js",
        color: "bg-green-100 text-green-700 border-green-200",
        points: [
          { code: "express()", desc: "Create server." },
          { code: "app.get()", desc: "GET route." },
          { code: "app.post()", desc: "POST route." },
          { code: "app.use()", desc: "Middleware." },
          { code: "res.json()", desc: "Send JSON." },
        ],
      },
      {
        title: "Express",
        color: "bg-gray-100 text-gray-700 border-gray-200",
        points: [
          { code: "router.get()", desc: "GET endpoint." },
          { code: "router.post()", desc: "POST endpoint." },
          { code: "req.body", desc: "Request data." },
          { code: "req.params", desc: "URL params." },
          { code: "next()", desc: "Next middleware." },
        ],
      },
      {
        title: "JWT",
        color: "bg-purple-100 text-purple-700 border-purple-200",
        points: [
          { code: "jwt.sign()", desc: "Create token." },
          { code: "jwt.verify()", desc: "Verify token." },
          { code: "Bearer token", desc: "Auth format." },
          { code: "req.user", desc: "User info." },
          { code: "auth middleware", desc: "Protect routes." },
        ],
      },
      {
        title: "API",
        color: "bg-indigo-100 text-indigo-700 border-indigo-200",
        points: [
          { code: "try/catch", desc: "Error handling." },
          { code: "res.status()", desc: "Status codes." },
          { code: "500 error", desc: "Server error." },
          { code: "async/await", desc: "Async handling." },
          { code: "error.message", desc: "Error details." },
        ],
      },
    ],
  },
  {
    category: "Database",
    icon: Database,
    items: [
      {
        title: "MongoDB",
        color: "bg-emerald-100 text-emerald-700 border-emerald-200",
        points: [
          { code: "find()", desc: "Get data." },
          { code: "insertOne()", desc: "Insert data." },
          { code: "updateOne()", desc: "Update data." },
          { code: "deleteOne()", desc: "Delete data." },
          { code: "aggregate()", desc: "Process data." },
        ],
      },
      {
        title: "Mongoose",
        color: "bg-teal-100 text-teal-700 border-teal-200",
        points: [
          { code: "Schema()", desc: "Define schema." },
          { code: "model()", desc: "Create model." },
          { code: "findById()", desc: "Find by ID." },
          { code: "save()", desc: "Save data." },
          { code: "populate()", desc: "Join data." },
        ],
      },
      {
        title: "Queries",
        color: "bg-pink-100 text-pink-700 border-pink-200",
        points: [
          { code: "$gt", desc: "Greater than." },
          { code: "$lt", desc: "Less than." },
          { code: "$in", desc: "Match values." },
          { code: "sort()", desc: "Sort results." },
          { code: "limit()", desc: "Limit results." },
        ],
      },
      {
        title: "Design",
        color: "bg-red-100 text-red-700 border-red-200",
        points: [
          { code: "ObjectId", desc: "Reference ID." },
          { code: "embedded docs", desc: "Nested data." },
          { code: "timestamps", desc: "Auto dates." },
          { code: "indexes", desc: "Speed queries." },
          { code: "validation", desc: "Data checks." },
        ],
      },
    ],
  },
];

const CheatSheet = () => {
  const [activeTab, setActiveTab] = useState("Frontend");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedCode, setCopiedCode] = useState(null);

  const [copyMessage, setCopyMessage] = useState("");

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setCopyMessage("Snippet copied.");
      setTimeout(() => {
        setCopiedCode((current) => current === code ? null : current);
        setCopyMessage("");
      }, 2000);
    } catch {
      setCopyMessage("Could not copy the snippet. You can select and copy the code manually.");
    }
  };

  const isSearching = searchQuery.trim().length > 0;
  
  const displayData = isSearching 
    ? cheatData.map(section => ({
        ...section,
        items: section.items.map(item => ({
          ...item,
          points: item.points.filter(p => 
            p.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
            p.desc.toLowerCase().includes(searchQuery.toLowerCase())
          )
        })).filter(item => item.points.length > 0)
      })).filter(section => section.items.length > 0)
    : cheatData.filter(section => section.category === activeTab);

  return (
    <section className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-200 selection:text-blue-900">
      <NavBar />

      <main id="main-content" tabIndex={-1} className="ui-container interior-hero interior-hero--resource flex-grow">
        
        {/* HERO SECTION */}
        <div className="mb-8">
          <h1 className="interior-title">
            Developer <span className="text-blue-600">Cheat Sheet</span>
          </h1>

          <p className="interior-lead">
            Find and copy code snippets instantly. The smartest way to revise core concepts before coding, projects, or interviews.
          </p>

          {/* Search Bar */}
          <div className="mt-6 max-w-xl relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="search"
              aria-label="Search code snippets"
              placeholder="Search for commands, hooks, methods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl leading-5 text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-colors shadow-sm text-lg"
            />
          </div>
        </div>

        {/* TABS NAVIGATION */}
        {!isSearching && (
          <div className="flex flex-wrap gap-2 mb-8">
            {cheatData.map((section) => {
              const Icon = section.icon;
              const isActive = activeTab === section.category;
              return (
                <button
                  key={section.category}
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(section.category)}
                  className={`flex items-center gap-2 min-h-11 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {section.category}
                </button>
              );
            })}
          </div>
        )}

        <p role="status" className={copyMessage && !copiedCode ? "mb-4 text-sm text-red-700" : "sr-only"}>{copyMessage}</p>

        {/* CONTENT AREA */}
        <div className="space-y-16">
          {displayData.length > 0 ? (
            displayData.map((section, idx) => (
              <div key={idx} className="min-w-0">
                
                {isSearching && (
                  <div className="flex items-center gap-3 mb-8">
                    <section.icon className="w-6 h-6 text-blue-600" />
                    <h2 className="text-2xl font-bold text-slate-900">
                      {section.category} Matches
                    </h2>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {section.items.map((item, index) => (
                    <div
                      key={index}
                      className="ui-card snippet-card min-w-0 flex flex-col overflow-hidden"
                    >
                      {/* Card Header */}
                      <div className={`px-5 py-4 border-b bg-slate-50 ${item.color.split(' ')[0]} bg-opacity-20`}>
                        <h3 className={`text-sm font-bold uppercase tracking-wider inline-flex px-3 py-1 rounded-full border ${item.color} bg-white`}>
                          {item.title}
                        </h3>
                      </div>

                      {/* Snippets List */}
                      <ul className="flex-grow p-5 space-y-3">
                        {item.points.map((point, i) => {
                          const isCopied = copiedCode === point.code;
                          return (
                            <li key={i}>
                              <button
                                type="button"
                                onClick={() => handleCopy(point.code)}
                                className="w-full rounded-lg border border-transparent p-3 text-left transition-colors hover:border-slate-200 hover:bg-slate-50"
                              >
                                <span className="sr-only">{isCopied ? "Snippet copied" : "Copy snippet"}</span>
                                <span className="flex items-start justify-between gap-2">
                                  <code className="min-w-0 select-text break-all rounded bg-slate-100 px-2 py-0.5 font-mono text-sm font-semibold text-slate-800">{point.code}</code>
                                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-slate-200 ${isCopied ? "bg-green-100 text-green-700" : "bg-white text-slate-500"}`}>
                                    {isCopied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                                  </span>
                                </span>
                                <span className="mt-2 block text-sm text-slate-500">{point.desc}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">No snippets found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your search query.</p>
            </div>
          )}
        </div>

        {/* CTA SECTION */}
        <div className="relative mt-32 bg-blue-600 rounded-3xl p-8 sm:p-12 overflow-hidden text-center shadow-2xl ">
          
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Stop Memorizing. Start Building.
            </h3>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
              Take these concepts and apply them to a real-world final year project with our expert guidance.
            </p>
            <button
              onClick={() => {
                window.location.href = "/";
              }}
              className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition transform hover:-translate-y-1 shadow-xl flex items-center justify-center gap-2 mx-auto"
            >
              Start My Project <Terminal className="w-5 h-5" />
            </button>
          </div>
        </div>

      </main>

      <Footer />
    </section>
  );
};

export default CheatSheet;