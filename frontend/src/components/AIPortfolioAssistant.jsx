import { useState, useRef, useEffect } from "react";
import { profile, projects, skillCategories } from "../data/portfolio";
import {
  Bot,
  Send,
  X,
  Sparkles,
  Maximize2,
  Minimize2,
  Trash2,
  CornerDownLeft,
  User,
  ArrowUpRight,
} from "lucide-react";

export default function AIPortfolioAssistant({ isOpen, setIsOpen, initialQuery }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm Dolagobinda's Portfolio AI Assistant. You can ask me anything about his technical stack, projects (like the YOLO Crowd Management or Document RAG), MCA education, or how to reach him.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (initialQuery) {
      handleSend(initialQuery);
    }
  }, [initialQuery]);

  const starterQuestions = [
    "Tell me about your YOLO Crowd project",
    "Explain the AI Document Assistant (RAG)",
    "What technologies do you use daily?",
    "What is your educational background?",
    "How can I contact Dolagobinda for a role?",
  ];

  // High-fidelity client-side fallback if backend API is not responding
  const clientFallbackRAG = (query) => {
    const q = query.toLowerCase();

    if (q.includes("crowd") || q.includes("yolo") || q.includes("vision") || q.includes("ratha")) {
      return (
        "**AI Crowd Management System**:\n" +
        "Dolagobinda designed this platform to monitor crowd density and classify safety risks in real-time, especially for large festivals like Puri Ratha Yatra.\n" +
        "- **Tech Stack:** Python, YOLO11, FastAPI, React.js, Tailwind CSS\n" +
        "- **Key Features:** CCTV/video stream inference, zone-based risk levels (Safe, Moderate, Critical), live operational dashboard, and incident logging."
      );
    }

    if (q.includes("document") || q.includes("rag") || q.includes("pdf")) {
      return (
        "**AI Document Assistant**:\n" +
        "An AI-driven document intelligence system built with a complete RAG (Retrieval-Augmented Generation) pipeline.\n" +
        "- **Tech Stack:** Python, FastAPI, LangChain, Gemini API, ChromaDB, PyMuPDF\n" +
        "- **Workflow:** Extracts PDF text, creates vector embeddings in ChromaDB, retrieves semantically relevant passages, and provides grounded answers with Gemini without hallucinations."
      );
    }

    if (q.includes("bharat") || q.includes("voice") || q.includes("language") || q.includes("odia")) {
      return (
        "**BharatAI Multilingual Assistant**:\n" +
        "An AI assistant supporting natural voice and text interactions across major Indian languages (Odia, Hindi, Bengali, Telugu, Tamil, Marathi, Punjabi, Gujarati, etc.) alongside English using Gemini API and voice synthesis."
      );
    }

    if (q.includes("doctor") || q.includes("prescripto") || q.includes("mern")) {
      return (
        "**Prescripto – Doctor Appointment Management**:\n" +
        "A full-stack MERN (React.js, Node.js, Express.js, MongoDB) web application featuring patient booking portals, physician schedules, appointment management, and automated reminders."
      );
    }

    if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language")) {
      return (
        "**Dolagobinda's Technical Toolkit**:\n" +
        "- **Languages:** Python, JavaScript, Java, C++, C\n" +
        "- **Frontend:** React.js, Tailwind CSS, HTML5, CSS3, 3D Canvas\n" +
        "- **Backend:** FastAPI (Python), Node.js, Express.js, REST APIs\n" +
        "- **Databases:** SQL, MySQL, MongoDB, ChromaDB\n" +
        "- **AI/ML:** Generative AI, LLMs, RAG, Gemini API, YOLO11, Embeddings\n" +
        "- **Tools:** Git, GitHub, VS Code, Postman, Vite"
      );
    }

    if (q.includes("education") || q.includes("mca") || q.includes("bca") || q.includes("college")) {
      return (
        "**Educational Journey**:\n" +
        "- **MCA (2025–2027)**: United School of Business Management (USBM), Bhubaneswar — CGPA: 8.2\n" +
        "- **BCA (2022–2025)**: United School of Business Management (USBM), Bhubaneswar — CGPA: 8.4 (Distinction)\n" +
        "- **Higher Secondary (2020–2022)**: Tetrahedron Higher Secondary School — 82.3%"
      );
    }

    if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("reach")) {
      return (
        "**Contact Dolagobinda Directly**:\n" +
        "- **Email:** dmahala2005@gmail.com\n" +
        "- **LinkedIn:** https://linkedin.com/in/dolagobindamahala2005\n" +
        "- **GitHub:** https://github.com/Lipun2005\n" +
        "- **Phone:** +91 7606059233\n" +
        "- **Location:** Odisha, India"
      );
    }

    return (
      `Dolagobinda Mahala is an MCA student (expected 2027) and aspiring software developer based in Odisha, India. ` +
      `He specializes in Python, React, FastAPI, and applied AI (YOLO11, RAG, LLMs). Ask me about his projects, skills, or education!`
    );
  };

  const handleSend = async (textToSend = inputValue) => {
    const text = textToSend.trim();
    if (!text || isThinking) return;

    const userMsg = {
      role: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsThinking(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL?.replace(/\\/+$/, "");
      if (!apiUrl) {
        throw new Error("Portfolio API URL is not configured; using local portfolio knowledge.");
      }
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) throw new Error("Backend offline or non-200");
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
          source: data.source,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      // Graceful instant fallback to client-side RAG engine
      const fallbackAnswer = clientFallbackRAG(text);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: fallbackAnswer,
          source: "client_rag",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button in bottom-right */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="floating-ai-trigger"
          aria-label="Open Ask My Portfolio AI"
        >
          <span className="trigger-pulse" />
          <div className="trigger-icon-box">
            <Sparkles size={20} className="text-amber-400" />
          </div>
          <div className="trigger-text-group">
            <span className="trigger-title">Ask My Portfolio AI</span>
            <span className="trigger-sub">Powered by Gemini & RAG</span>
          </div>
        </button>
      )}

      {/* Floating Chat Modal / Drawer */}
      {isOpen && (
        <aside
          className={`ai-chat-window ${isExpanded ? "expanded" : ""}`}
          aria-label="Ask My Portfolio AI Dialog"
        >
          {/* Header */}
          <div className="chat-window-header">
            <div className="header-left">
              <div className="bot-avatar-box">
                <Bot size={18} className="text-amber-400" />
              </div>
              <div className="header-titles">
                <span className="header-title">Ask My Portfolio AI</span>
                <span className="header-status">
                  <span className="online-dot" /> Grounded in Verified Data
                </span>
              </div>
            </div>

            <div className="header-right-actions">
              <button
                onClick={() => setMessages([messages[0]])}
                className="header-icon-btn"
                title="Clear conversation"
              >
                <Trash2 size={15} />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="header-icon-btn hidden sm:block"
                title={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="header-icon-btn close-btn"
                title="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Log */}
          <div className="chat-messages-container">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message-row ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === "assistant" ? (
                    <Bot size={15} className="text-amber-400" />
                  ) : (
                    <User size={15} className="text-sky-300" />
                  )}
                </div>
                <div className="message-bubble">
                  <div className="message-text">
                    {msg.text.split("\n").map((line, i) => (
                      <p key={i} className={line.startsWith("- ") ? "bullet-line" : ""}>
                        {line}
                      </p>
                    ))}
                  </div>
                  <span className="message-time">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="chat-message-row assistant">
                <div className="message-avatar">
                  <Bot size={15} className="text-amber-400" />
                </div>
                <div className="message-bubble thinking">
                  <div className="thinking-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="thinking-text">Consulting portfolio knowledge...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Question Chips */}
          <div className="chat-quick-chips">
            {starterQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                disabled={isThinking}
                className="quick-chip-btn"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="chat-input-bar"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything about Dolagobinda's skills, projects..."
              className="chat-input-field"
              disabled={isThinking}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isThinking}
              className="chat-send-btn"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
