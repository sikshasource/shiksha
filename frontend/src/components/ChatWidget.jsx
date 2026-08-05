import React, { useState, useEffect, useRef, useMemo } from "react";
import axios from "axios";
import { Sparkles, X, MessageSquare, Send } from "lucide-react";
import FavIcon from "/ChatBot-Ico.png"; // from public/Fav.png

const API_URL = "https://shiksha-chatbot.onrender.com/chat";

// Shiksha icon using your favicon image
function ShikshaIcon({ size = 20 }) {
  return (
    <div
      className="flex items-center justify-center rounded-full bg-white shadow-md overflow-hidden flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <img
        src={FavIcon}
        alt="Shiksha Source"
        className="w-full h-full object-contain p-0.5"
      />
    </div>
  );
}

function SuggestionPill({ label, onClick }) {
  return (
    <button
      onClick={() => onClick(label)}
      className="inline-flex items-center px-3 py-1.5 rounded-full border border-blue-200/60 bg-blue-50/50 backdrop-blur-sm text-xs font-medium text-blue-700 hover:bg-blue-100 hover:border-blue-300 transition-all duration-300 whitespace-nowrap active:scale-95"
    >
      {label}
    </button>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // {role,text,time}
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Floating button position handling (optional: just fix it to bottom right for mobile)
  const [position, setPosition] = useState({ x: 24, y: 24 });
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Welcome message
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          text: "Hi! I'm Shiksha AI ✨\n\nI can help you build your final year project, choose the right technology stack, or guide you on documentation and vivas. How can I assist you today?",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }
  }, [open, messages.length]);

  const appendMessage = (role, text) => {
    setMessages((m) => [
      ...m,
      {
        role,
        text,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  const sendMessage = async (overrideText) => {
    const finalText = typeof overrideText === "string" ? overrideText : input;
    if (!finalText.trim() || loading) return;

    appendMessage("user", finalText);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        API_URL,
        { message: finalText },
        { headers: { "Content-Type": "application/json" } }
      );

      const replyText = res.data?.reply || "No reply from server.";
      appendMessage("assistant", replyText);
    } catch (err) {
      const errorReply =
        err.response?.data?.reply ||
        "Server error. Please try again or contact us directly at +91 94823 84644.";
      appendMessage("assistant", errorReply);
    }

    setLoading(false);
  };

  // Intent-based suggestions
  const suggestionLabels = useMemo(() => {
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    const text = lastUser?.text?.toLowerCase() || "";
    const suggestions = [];

    if (/college|university|engineering|btech|mca|bca|degree/.test(text)) {
      suggestions.push("Show me project domains for my degree");
      suggestions.push("What are the best final year projects for my branch?");
    }
    if (/course|branch|stream|cse|ece|civil|mechanical/.test(text)) {
      suggestions.push("Suggest project ideas for my course");
      suggestions.push("Do you support mini projects?");
    }
    if (/bangalore|tumakuru|mysore|location|near me|city|state/.test(text)) {
      suggestions.push("Can you help students outside my city?");
    }
    if (/exam|viva|internal|external|review/.test(text)) {
      suggestions.push("How do you help with viva preparation?");
      suggestions.push("Do you provide IEEE documentation?");
    }
    if (/fee|fees|cost|price|charge|payment/.test(text)) {
      suggestions.push("How much do you charge for a full project?");
      suggestions.push("Is payment in installments available?");
    }
    if (/placement|job|internship|career/.test(text)) {
      suggestions.push("Will this project help in placements?");
      suggestions.push("Do you provide guidance for interviews?");
    }
    if (suggestions.length === 0) {
      suggestions.push("Show services you provide");
      suggestions.push("Do you help with AI/ML projects?");
      suggestions.push("How can I contact Shiksha Source?");
    }
    return suggestions.slice(0, 3);
  }, [messages]);

  return (
    <>
      {/* Floating Button */}
      <div
        className={`fixed z-50 transition-all duration-500 ease-in-out ${open ? 'opacity-0 scale-50 pointer-events-none' : 'opacity-100 scale-100'}`}
        style={{ bottom: position.y, right: position.x }}
      >
        <button
          onClick={() => setOpen(true)}
          className="group flex items-center justify-center w-14 h-14 sm:w-auto sm:h-auto sm:px-5 sm:py-3.5 bg-slate-900 text-white rounded-full shadow-2xl shadow-blue-900/20 hover:scale-105 hover:bg-slate-800 transition-all duration-300 ring-4 ring-slate-900/10"
        >
          <ShikshaIcon size={24} className="sm:mr-3" />
          <span className="hidden sm:inline font-semibold tracking-wide ml-3">
            Ask Shiksha AI
          </span>
          <Sparkles className="hidden sm:block w-4 h-4 ml-2 text-blue-400 group-hover:text-blue-300 transition-colors animate-pulse" />
        </button>
      </div>

      {/* Chat Window Overlay (Mobile Only) */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 sm:hidden transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setOpen(false)}
      />

      {/* Chat Window */}
      <div
        className={`fixed z-50 flex flex-col bg-white sm:rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] sm:border border-slate-200 transition-all duration-500 ease-out origin-bottom-right
          ${open ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8 pointer-events-none'}
          bottom-0 right-0 w-full h-[85vh] sm:bottom-6 sm:right-6 sm:w-[400px] sm:h-[600px]`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-900 text-white sm:rounded-t-2xl relative overflow-hidden">
          {/* Subtle bg glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-[50px] opacity-20 pointer-events-none"></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="relative">
              <ShikshaIcon size={36} />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-wide flex items-center gap-1.5">
                Shiksha AI <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              </span>
              <span className="text-[11px] text-slate-400 font-medium tracking-wide uppercase">
                Usually responds instantly
              </span>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 transition-colors relative z-10 active:scale-95"
          >
            <X className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-slate-50/50">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className="max-w-[85%] flex flex-col">
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    m.role === "user"
                      ? "bg-blue-600 text-white rounded-br-sm"
                      : "bg-white text-slate-800 rounded-bl-sm border border-slate-200"
                  }`}
                >
                  {m.role === "assistant" && (
                    <div className="flex items-center gap-1.5 mb-2 border-b border-slate-100 pb-2">
                      <ShikshaIcon size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Shiksha Source
                      </span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap font-medium">{m.text}</p>
                </div>
                <p
                  className={`text-[10px] font-medium text-slate-400 mt-1.5 ${
                    m.role === "user" ? "text-right" : "text-left ml-1"
                  }`}
                >
                  {m.time}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="bg-white text-slate-500 border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 text-xs flex items-center gap-2 shadow-sm">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {suggestionLabels.length > 0 && (
          <div className="px-4 py-3 bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.02)] relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Suggested Questions
            </p>
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {suggestionLabels.map((label) => (
                <SuggestionPill
                  key={label}
                  label={label}
                  onClick={(text) => sendMessage(text)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-3 sm:p-4 bg-white sm:rounded-b-2xl border-t border-slate-100">
          <div className="flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-1.5 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
            <textarea
              rows={1}
              className="flex-1 max-h-32 resize-none bg-transparent px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px';
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              disabled={loading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="flex-shrink-0 flex items-center justify-center w-10 h-10 mb-0.5 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

