import { useState, useEffect, useRef, useMemo } from "react";
import axios from "axios";
import { Sparkles, X, Send } from "lucide-react";
import openDialogFrom from "../motion/openDialogFrom";
import Dialog from "./ui/Dialog";

const API_URL = "https://shiksha-chatbot.onrender.com/chat";

// Shiksha icon using your favicon image
function ShikshaIcon({ size = 20, className = "" }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-white overflow-hidden shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/ChatBot-Ico.png"
        alt=""
        className="w-full h-full object-contain p-0.5"
      />
    </div>
  );
}

function SuggestionPill({ label, onClick }) {
  return (
    <button
      onClick={() => onClick(label)}
      className="inline-flex items-center px-3 py-1.5 min-h-9 rounded-lg border border-blue-200/60 bg-blue-50/50 backdrop-blur-sm text-xs font-medium text-blue-700 hover:bg-blue-100 hover:border-blue-300 transition-colors duration-[var(--motion-control)] text-left"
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
  
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  function openChat() {
    setOpen(true);
    setMessages((current) => current.length ? current : [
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
      <button
        type="button" className="chat-launcher ui-button" onClick={(event) => openDialogFrom(event, openChat)}
        aria-label="Ask Shiksha AI" aria-haspopup="dialog" aria-expanded={open} aria-controls="shiksha-chat"
      >
        <ShikshaIcon size={24} />
        <span>Ask Shiksha AI</span>
      </button>

      <Dialog open={open} onClose={() => setOpen(false)} id="shiksha-chat" aria-labelledby="chat-title" className="chat-dialog" dismissOnBackdrop>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-900 text-white sm:rounded-t-2xl relative overflow-hidden">
          <div className="flex items-center gap-4 relative z-10">
            <div className="relative">
              <ShikshaIcon size={36} />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <span id="chat-title" className="font-bold text-base tracking-wide flex items-center gap-1.5">
                Shiksha AI <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              </span>
              <span className="text-xs text-slate-300">
                Usually responds instantly
              </span>
            </div>
          </div>
          <button
            type="button" aria-label="Close chat"
            onClick={() => setOpen(false)}
            className="grid min-h-11 min-w-11 place-items-center rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* Messages */}
        <div role="log" aria-label="Chat messages" className="flex-1 min-h-0 overflow-y-auto px-4 py-5 space-y-4 bg-slate-50/50">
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
                  className={`text-xs font-medium text-slate-500 mt-1.5 ${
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
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 motion-skeleton" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 motion-skeleton" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 motion-skeleton" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {suggestionLabels.length > 0 && (
          <div className="px-4 py-3 bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.02)] relative z-10">
            <p className="text-xs font-semibold text-slate-600 mb-2">
              Suggested Questions
            </p>
            <div className="flex flex-wrap gap-2">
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
              aria-label="Message"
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
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              disabled={loading}
            />
            <button
              type="button" aria-label="Send message"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="flex-shrink-0 flex items-center justify-center w-11 h-11 mb-0.5 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

