import { useState, useEffect } from "react";
import { profile } from "./data/portfolio";
import Navbar from "./components/Navbar";
import BackgroundCanvas from "./components/BackgroundCanvas";
import HeroPortrait3D from "./components/HeroPortrait3D";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import AIResumeAssistant from "./components/AIResumeAssistant";
import AIPortfolioAssistant from "./components/AIPortfolioAssistant";
import EducationTimeline from "./components/EducationTimeline";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  MapPin,
  GraduationCap,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  FileText,
  ExternalLink,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function App() {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialQuery, setChatInitialQuery] = useState("");

  // Cycle through professional roles in hero
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % profile.titles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleOpenChatWithQuery = (query) => {
    setChatInitialQuery(query);
    setIsChatOpen(true);
  };

  const handleDownloadResume = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#F59E0B", "#38BDF8", "#10B981"],
      });
    } catch {}
  };

  return (
    <div className="portfolio-app-root">
      {/* Background Interactive 3D/2D Constellation Canvas */}
      <BackgroundCanvas />

      {/* Sticky Glassmorphic Navbar */}
      <Navbar onOpenChat={() => setIsChatOpen(true)} />

      <main className="main-content-flow">
        {/* =========================================================
            1. HERO SECTION – FIRST IMPRESSION & 3D PORTRAIT
           ========================================================= */}
        <section className="hero-section" id="home">
          <div className="hero-grid-layout">
            {/* Left Column: Introduction & Professional Titles */}
            <div className="hero-text-content">
              {/* Availability Badge */}
              <div className="hero-status-pill">
                <span className="pulse-indicator" />
                <span>{profile.availabilityStatus}</span>
              </div>

              {/* Eyebrow */}
              <span className="hero-eyebrow">
                MCA STUDENT · FULL-STACK DEVELOPER · AI/ML ENTHUSIAST
              </span>

              {/* Main Heading */}
              <h1 className="hero-heading">
                Hello, I'm <br />
                <span className="text-gradient-gold">{profile.name}</span>.
              </h1>

              {/* Rotating Animated Roles */}
              <div className="hero-rotating-roles-box">
                <span className="role-prefix">I am a</span>
                <span key={activeRoleIndex} className="role-animated-text">
                  {profile.titles[activeRoleIndex]}
                </span>
              </div>

              {/* Tagline */}
              <p className="hero-tagline">
                "{profile.tagline}"
              </p>

              {/* Supporting Bio */}
              <p className="hero-description">
                {profile.bio}
              </p>

              {/* Action Buttons */}
              <div className="hero-actions-row">
                <a href="#projects" className="btn-hero-primary">
                  <span>Explore My Projects</span>
                  <ArrowDownRight size={16} />
                </a>

                <a
                  href={profile.resumePath}
                  download="Dolagobinda_Mahala_Resume.pdf"
                  onClick={handleDownloadResume}
                  className="btn-hero-secondary"
                >
                  <Download size={15} />
                  <span>Download Resume</span>
                </a>

                <a href="#contact" className="btn-hero-outline">
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Social Links & Meta */}
              <div className="hero-meta-row">
                <div className="hero-social-group">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-link"
                    title="GitHub Profile"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-link"
                    title="LinkedIn Profile"
                  >
                    <Linkedin size={17} />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="hero-social-link"
                    title="Direct Email"
                  >
                    <Mail size={17} />
                  </a>
                </div>

                <div className="hero-quick-tags">
                  <span className="meta-tag">
                    <MapPin size={13} className="text-amber-400" /> {profile.location}
                  </span>
                  <span className="meta-tag">
                    <GraduationCap size={14} className="text-amber-400" /> MCA Class of 2027
                  </span>
                </div>
              </div>

              {/* Verified Metrics Counter */}
              <div className="hero-stats-strip">
                {profile.stats.map((st, i) => (
                  <div key={i} className="stat-item">
                    <span className="stat-number">{st.value}</span>
                    <span className="stat-label">{st.label}</span>
                    <span className="stat-detail">{st.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Dolagobinda's Actual 3D Portrait */}
            <div className="hero-3d-wrapper">
              <HeroPortrait3D />
            </div>
          </div>
        </section>

        {/* Tech Marquee Ticker */}
        <div className="tech-ticker-bar" aria-hidden="true">
          <div className="ticker-inner">
            <span>PYTHON</span> · <span>FASTAPI</span> · <span>REACT.JS</span> · <span>YOLO11</span> · <span>GENERATIVE AI</span> · <span>RAG ARCHITECTURE</span> · <span>GEMINI API</span> · <span>CHROMADB</span> · <span>NODE.JS</span> · <span>MONGODB</span> · <span>MYSQL</span> · <span>VITE</span>
          </div>
        </div>

        {/* =========================================================
            2. ABOUT ME SECTION – PHILOSOPHY & NARRATIVE
           ========================================================= */}
        <section className="section-container" id="about">
          <div className="section-header">
            <span className="section-eyebrow">01 / CANDIDATE IDENTITY</span>
            <h2 className="section-title">
              Curiosity, Code & <span className="text-gradient-gold">Practical Innovation</span>.
            </h2>
            <p className="section-subtitle">
              Turning fundamental computational theory into intelligent digital solutions that solve real problems.
            </p>
          </div>

          <div className="about-split-layout">
            {/* Left: Narrative */}
            <div className="about-narrative-card">
              <h3 className="about-heading">
                Driven by curiosity. Grounded by engineering discipline.
              </h3>
              <p>
                I am an MCA student graduating in 2027 with a strong passion for software engineering,
                computer vision, and applied artificial intelligence. Having graduated my BCA with distinction
                (8.4 CGPA) from United School of Business Management (USBM), Bhubaneswar, I have built a solid
                foundation across Data Structures, Object-Oriented Design (Java, C++), and Modern Full-Stack Web Development.
              </p>
              <p>
                My engineering focus centers on bridging machine learning with robust production software:
                designing high-throughput FastAPI services, deploying YOLO object detection for high-density
                crowd safety (such as the Puri Ratha Yatra platform), and constructing hallucination-free
                RAG document assistants using ChromaDB and the Gemini API.
              </p>
              <p>
                My ultimate goal is to join a collaborative software engineering team where I can contribute to
                scalable distributed architectures, learn from seasoned engineers, and build software that creates tangible impact.
              </p>

              <div className="about-actions-strip">
                <button
                  onClick={() => handleOpenChatWithQuery("What is Dolagobinda's engineering background?")}
                  className="btn-about-ai"
                >
                  <Sparkles size={14} className="text-amber-400" />
                  <span>Ask AI About My Background</span>
                </button>
                <a href="#projects" className="about-link-explore">
                  <span>View Verified Work</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Right: Pillars & Principles */}
            <div className="about-pillars-column">
              <div className="pillar-card">
                <div className="pillar-num">01</div>
                <div>
                  <h4 className="pillar-title">Learn by Building Real Systems</h4>
                  <p className="pillar-desc">
                    Theory solidifies through implementation. Every technology I learn is validated
                    by creating a working project, testing edge cases, and measuring real-world performance.
                  </p>
                </div>
              </div>

              <div className="pillar-card">
                <div className="pillar-num">02</div>
                <div>
                  <h4 className="pillar-title">Full-Stack & AI Convergence</h4>
                  <p className="pillar-desc">
                    Great AI requires great software engineering. I ensure machine learning models
                    are wrapped in well-structured, asynchronous REST APIs with responsive, accessible user interfaces.
                  </p>
                </div>
              </div>

              <div className="pillar-card">
                <div className="pillar-num">03</div>
                <div>
                  <h4 className="pillar-title">Honest & Accountable Engineering</h4>
                  <p className="pillar-desc">
                    I present my capabilities with integrity. I believe in continuous improvement,
                    deep code comprehension, and disciplined version control.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. TECHNICAL SKILLS SECTION
           ========================================================= */}
        <SkillsSection />

        {/* =========================================================
            4. PROJECTS SHOWCASE SECTION (ALL 6 PROJECTS + MODAL)
           ========================================================= */}
        <ProjectsSection />

        {/* =========================================================
            5. AI FEATURES SHOWCASE (FEATURES A, B, C, D)
           ========================================================= */}
        <section className="section-container" id="ai-features">
          <div className="section-header">
            <span className="section-eyebrow">INTELLIGENT ARCHITECTURE</span>
            <h2 className="section-title">
              Embedded <span className="text-gradient-gold">AI Capabilities</span>.
            </h2>
            <p className="section-subtitle">
              This portfolio is not just decorative—it is equipped with 4 functional AI tools
              powered by Gemini API, RAG principles, and verified portfolio data.
            </p>
          </div>

          {/* 4 Feature Overview Cards */}
          <div className="ai-features-overview-grid">
            <div
              className="ai-feature-card cursor-pointer"
              onClick={() => setIsChatOpen(true)}
            >
              <div className="feature-icon-box bg-amber-500/10 text-amber-400">
                <Sparkles size={20} />
              </div>
              <span className="feature-pill">Feature A</span>
              <h3 className="feature-card-title">Portfolio AI Assistant</h3>
              <p className="feature-card-desc">
                Floating Gemini-powered conversational agent answering real questions about my projects,
                skills, and qualifications with source grounding.
              </p>
              <span className="feature-link-trigger">
                Launch Chatbot <ArrowRight size={13} />
              </span>
            </div>

            <div
              className="ai-feature-card cursor-pointer"
              onClick={() => {
                const el = document.getElementById("projects");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="feature-icon-box bg-sky-500/10 text-sky-400">
                <Code2 size={20} />
              </div>
              <span className="feature-pill">Feature B</span>
              <h3 className="feature-card-title">Smart Project Finder</h3>
              <p className="feature-card-desc">
                Natural-language project discovery toolbar that automatically matches technology tags,
                architectures, and capabilities across my 6 verified projects.
              </p>
              <span className="feature-link-trigger">
                Try Search Chips <ArrowRight size={13} />
              </span>
            </div>

            <div className="ai-feature-card">
              <div className="feature-icon-box bg-emerald-500/10 text-emerald-400">
                <FileText size={20} />
              </div>
              <span className="feature-pill">Feature C</span>
              <h3 className="feature-card-title">AI Resume Assistant</h3>
              <p className="feature-card-desc">
                Interactive qualification explorer tailored for recruiters to quickly verify technical competencies,
                academic scores, and role availability.
              </p>
              <span className="feature-link-trigger text-emerald-400">
                Active Below ↓
              </span>
            </div>

            <div
              className="ai-feature-card cursor-pointer"
              onClick={() => {
                const el = document.getElementById("contact");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="feature-icon-box bg-purple-500/10 text-purple-400">
                <Layers size={20} />
              </div>
              <span className="feature-pill">Feature D</span>
              <h3 className="feature-card-title">AI Contact Assistant</h3>
              <p className="feature-card-desc">
                Assisted communication composer allowing visitors to select their inquiry intent and generate
                tailored professional message drafts before transmission.
              </p>
              <span className="feature-link-trigger">
                Open Contact Section <ArrowRight size={13} />
              </span>
            </div>
          </div>

          {/* Interactive Feature C Widget Embedded */}
          <div className="mt-8">
            <AIResumeAssistant onSelectQuery={(title) => handleOpenChatWithQuery(`Tell me about: ${title}`)} />
          </div>
        </section>

        {/* =========================================================
            6. EDUCATION & TIMELINE SECTION
           ========================================================= */}
        <EducationTimeline />

        {/* =========================================================
            7. RESUME SECTION
           ========================================================= */}
        <section className="section-container" id="resume">
          <div className="section-header">
            <span className="section-eyebrow">VERIFIED CREDENTIALS</span>
            <h2 className="section-title">
              Official <span className="text-gradient-gold">Curriculum Vitae</span>.
            </h2>
            <p className="section-subtitle">
              Review my verified educational record, technical proficiencies, and documented projects.
            </p>
          </div>

          <div className="resume-showcase-card">
            <div className="resume-card-left">
              <div className="resume-badge">VERIFIED ATS RESUME</div>
              <h3 className="resume-name">{profile.name}</h3>
              <p className="resume-headline">
                MCA Student (2025–2027) · Aspiring Software Developer · Python & Full-Stack Engineer
              </p>
              <p className="resume-contact-inline">
                {profile.email} · {profile.phone} · {profile.location}
              </p>

              <div className="resume-highlights-grid">
                <div className="resume-stat-box">
                  <span className="box-val">8.4</span>
                  <span className="box-lbl">BCA CGPA (USBM)</span>
                </div>
                <div className="resume-stat-box">
                  <span className="box-val">8.2</span>
                  <span className="box-lbl">Current MCA CGPA</span>
                </div>
                <div className="resume-stat-box">
                  <span className="box-val">6+</span>
                  <span className="box-lbl">Functional Projects</span>
                </div>
              </div>

              <div className="resume-cta-buttons">
                <a
                  href={profile.resumePath}
                  download="Dolagobinda_Mahala_Resume.pdf"
                  onClick={handleDownloadResume}
                  className="btn-resume-download"
                >
                  <Download size={16} />
                  <span>Download Resume PDF</span>
                </a>
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-resume-view"
                >
                  <ExternalLink size={16} />
                  <span>View in New Tab</span>
                </a>
              </div>
            </div>

            <div className="resume-card-right">
              <div className="resume-preview-frame">
                <div className="preview-top-bar">
                  <span className="frame-dot bg-rose-500" />
                  <span className="frame-dot bg-amber-500" />
                  <span className="frame-dot bg-emerald-500" />
                  <span className="frame-title">Dolagobinda_Mahala_Resume.pdf</span>
                </div>
                <div className="preview-content-mock">
                  <div className="mock-title">DOLAGOBINDA MAHALA</div>
                  <div className="mock-sub">MCA · Full-Stack & Python Developer</div>
                  <div className="mock-divider" />
                  <div className="mock-section-title">EDUCATION</div>
                  <div className="mock-text">Master of Computer Applications (MCA) — USBM (2025–2027)</div>
                  <div className="mock-text">Bachelor of Computer Applications (BCA) — USBM (2022–2025) · 8.4 CGPA</div>
                  <div className="mock-divider" />
                  <div className="mock-section-title">FEATURED PROJECTS</div>
                  <div className="mock-text">✦ AI Crowd Management System (YOLO11, FastAPI, React)</div>
                  <div className="mock-text">✦ AI Document Assistant (RAG, ChromaDB, Gemini API)</div>
                  <div className="mock-text">✦ Prescripto (React, Node.js, Express, MongoDB)</div>
                  <div className="mock-divider" />
                  <div className="mock-section-title">CORE SKILLS</div>
                  <div className="mock-text">Python, React, FastAPI, Node.js, SQL, MongoDB, YOLO, ChromaDB</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            8. CONTACT SECTION (FORM + AI CONTACT ASSISTANT)
           ========================================================= */}
        <ContactSection />
      </main>

      {/* Footer & Back-to-Top */}
      <Footer />

      {/* Floating AI Portfolio Assistant (Feature A) */}
      <AIPortfolioAssistant
        isOpen={isChatOpen}
        setIsOpen={setIsChatOpen}
        initialQuery={chatInitialQuery}
      />
    </div>
  );
}
