import { useState } from "react";
import { Sparkles, Brain, FileText, Check, ChevronRight } from "lucide-react";
import { profile } from "../data/portfolio";

export default function AIResumeAssistant({ onSelectQuery }) {
  const [selectedTopic, setSelectedTopic] = useState("overview");

  const resumeQueries = [
    {
      id: "overview",
      title: "Core Qualifications",
      summary: "MCA candidate (Expected 2027) with BCA (8.4 CGPA). Strong background in Python, React, FastAPI, SQL/MongoDB, and practical AI integrations.",
      highlights: ["MCA from USBM Bhubaneswar", "BCA Graduated with 8.4 CGPA", "Strong foundations in DSA & OOP"],
    },
    {
      id: "ai_readiness",
      title: "AI & ML Competencies",
      summary: "Specialized in Computer Vision (YOLO11 real-time crowd detection) and Generative AI (RAG with ChromaDB & LangChain, Gemini API multilingual workflows).",
      highlights: ["YOLO11 person detection & density", "RAG vector search with ChromaDB", "Gemini API multi-modal integration"],
    },
    {
      id: "backend_systems",
      title: "Backend & Systems",
      summary: "Experienced in designing asynchronous RESTful APIs using Python FastAPI, alongside Node.js and Express.js with relational (MySQL) and NoSQL (MongoDB) databases.",
      highlights: ["FastAPI asynchronous endpoints", "Express.js REST controllers", "Clean relational & NoSQL schema design"],
    },
    {
      id: "roles",
      title: "Target Roles & Availability",
      summary: "Open to Associate Software Developer, Python Backend Developer, and AI/ML Engineer Intern positions starting immediately.",
      highlights: ["Immediate internship/co-op availability", "Full-time software roles upon graduation", "Fast learner with disciplined work ethic"],
    },
  ];

  const currentTopic = resumeQueries.find((q) => q.id === selectedTopic) || resumeQueries[0];

  return (
    <div className="ai-resume-card">
      <div className="ai-card-badge-row">
        <span className="ai-feature-pill">
          <Brain size={14} className="text-amber-400" />
          <span>Feature C · AI Resume Assistant</span>
        </span>
        <span className="ai-status-indicator">Verified Data Grounding</span>
      </div>

      <div className="ai-resume-content-layout">
        {/* Left selector buttons */}
        <div className="ai-topic-tabs">
          {resumeQueries.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedTopic(item.id);
                if (onSelectQuery) onSelectQuery(item.title);
              }}
              className={`ai-topic-btn ${selectedTopic === item.id ? "active" : ""}`}
            >
              <span>{item.title}</span>
              <ChevronRight size={14} className="topic-arrow" />
            </button>
          ))}
        </div>

        {/* Right query result box */}
        <div className="ai-topic-display">
          <div className="display-header">
            <h4 className="topic-title">{currentTopic.title}</h4>
            <span className="topic-badge">Dolagobinda Mahala</span>
          </div>
          <p className="topic-summary">{currentTopic.summary}</p>
          <div className="topic-checklist">
            {currentTopic.highlights.map((point, idx) => (
              <div key={idx} className="topic-point">
                <Check size={14} className="text-emerald-400" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
