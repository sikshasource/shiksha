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

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-grow w-full">
        
        {/* HERO SECTION */}
        <div className="text-center mb-16 animate-fadeUp">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6 border border-blue-200 shadow-sm">
            <Terminal className="w-4 h-4" />
            <span>Interactive Revision Tool</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Developer <span className="text-blue-600">Cheat Sheet</span>
          </h1>

          <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg">
            Find and copy code snippets instantly. The smartest way to revise core concepts before coding, projects, or interviews.
          </p>

          {/* Search Bar */}
          <div className="mt-10 max-w-xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search for commands, hooks, methods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl leading-5 text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all shadow-sm text-lg"
            />
          </div>
        </div>

        {/* TABS NAVIGATION */}
        {!isSearching && (
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fadeIn delay-100">
            {cheatData.map((section) => {
              const Icon = section.icon;
              const isActive = activeTab === section.category;
              return (
                <button
                  key={section.category}
                  onClick={() => setActiveTab(section.category)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md transform scale-105"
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

        {/* CONTENT AREA */}
        <div className="space-y-16">
          {displayData.length > 0 ? (
            displayData.map((section, idx) => (
              <div key={idx} className="animate-slideUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                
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
                      className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-blue-300 hover:-translate-y-1"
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
                            <li
                              key={i}
                              onClick={() => handleCopy(point.code)}
                              className="relative p-3 rounded-xl border border-transparent hover:border-slate-200 hover:bg-slate-50 cursor-pointer transition group/point"
                            >
                              <div className="flex justify-between items-start gap-2">
                                <code className="font-mono text-sm text-slate-800 font-semibold bg-slate-100 px-2 py-0.5 rounded break-all">
                                  {point.code}
                                </code>
                                <button
                                  className={`flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg transition-all ${
                                    isCopied
                                      ? "bg-green-100 text-green-600"
                                      : "bg-white text-slate-400 border border-slate-200 opacity-0 group-hover/point:opacity-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                                  }`}
                                  title="Copy snippet"
                                >
                                  {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                </button>
                              </div>
                              <p className="text-sm text-slate-500 mt-2">
                                {point.desc}
                              </p>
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
        <div className="relative mt-32 bg-blue-600 rounded-3xl p-8 sm:p-12 overflow-hidden text-center shadow-2xl animate-fadeUp delay-300">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-blue-700 rounded-full blur-3xl opacity-50"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-white mb-4">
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

      </div>

      <Footer />
    </section>
  );
};

export default CheatSheet;