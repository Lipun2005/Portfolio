"""
Dolagobinda Mahala Portfolio - Production FastAPI Backend
Provides:
- Health check endpoints
- Gemini-powered AI Portfolio Assistant with smart offline fallback
- Contact inquiry handler with validation
- Profile metadata endpoint
"""

import os
import re
import logging
from pathlib import Path
from typing import List, Optional
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv

# Configure logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("portfolio-backend")

# Load environment variables
env_path = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(dotenv_path=env_path)

app = FastAPI(
    title="Dolagobinda Mahala Portfolio API",
    description="Backend services for Dolagobinda Mahala's 3D AI-Powered Developer Portfolio",
    version="1.0.0",
)

# CORS configuration - supports local development and production deployments
LOCAL_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]
DEPLOYED_ORIGINS = [
    origin.strip().rstrip("/")
    for origin in os.getenv("FRONTEND_URL", "").split(",")
    if origin.strip()
]
ALLOWED_ORIGINS = LOCAL_ORIGINS + DEPLOYED_ORIGINS
ALLOW_ALL_ORIGINS = os.getenv("ALLOW_ALL_ORIGINS", "false").lower() == "true"

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if ALLOW_ALL_ORIGINS else ALLOWED_ORIGINS,
    # The API does not use cookie-based authentication; wildcard CORS must not
    # be combined with credentialed requests.
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

# Verified Portfolio Knowledge Base
PORTFOLIO_KNOWLEDGE = """
You are the official Portfolio AI Assistant for Dolagobinda Mahala.
Your tone is professional, enthusiastic, polite, and technically precise.

--- CANDIDATE PROFILE ---
Full Name: Dolagobinda Mahala
Professional Titles: Aspiring Software Developer, Python Developer, AI/ML Enthusiast, Full-Stack Developer, Problem Solver
Current Status: Master of Computer Applications (MCA) student, expected graduation in 2027
Location: Odisha, India (Gopinathpur, Jajpur / Bhubaneswar)
Email: dmahala2005@gmail.com
LinkedIn: https://linkedin.com/in/dolagobindamahala2005
GitHub: https://github.com/Lipun2005
Phone: +91 7606059233

--- EDUCATION ---
1. Master of Computer Applications (MCA)
   - Institution: United School of Business Management (USBM), Bhubaneswar
   - Duration: 2025 - Present (Expected Graduation: 2027)
   - Current CGPA: 8.2 / 10
2. Bachelor of Computer Applications (BCA)
   - Institution: United School of Business Management (USBM), Bhubaneswar
   - Duration: 2022 - 2025
   - CGPA: 8.4 / 10
3. Higher Secondary Education (Intermediate in Science)
   - Institution: Tetrahedron Higher Secondary School
   - Duration: 2020 - 2022
   - Score: 82.3%

--- TECHNICAL SKILLS ---
- Programming Languages: Python, C, C++, Java, JavaScript
- Frontend Development: React.js, Tailwind CSS, HTML5, CSS3, JavaScript (ES6+), Responsive UI, 3D Canvas
- Backend Development: Python, FastAPI, Node.js, Express.js, RESTful API design
- Databases: SQL, MySQL, MongoDB, ChromaDB (Vector Database)
- AI & Machine Learning: Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Prompt Engineering, Gemini API, YOLO (YOLO11), Computer Vision, Embeddings, AI Chatbots
- Developer Tools: Git, GitHub, VS Code, Postman, Vite

--- VERIFIED PROJECTS ---
1. AI Document Assistant (RAG System)
   - Summary: AI-powered document QA system allowing users to upload PDFs and query contents with grounded, context-aware answers.
   - Key Features: PDF text extraction, chunking, semantic search with ChromaDB vector store, RAG pipeline, Gemini API answers, FastAPI backend.
   - Tech Stack: Python, FastAPI, LangChain, Gemini API, ChromaDB, PyMuPDF.

2. AI Crowd Management System
   - Summary: Real-time computer vision crowd monitoring and risk classification platform designed for large events like Puri Ratha Yatra.
   - Key Features: YOLO11 object detection, real-time person count, density estimation, risk classification (Low/Medium/High), zone monitoring, live React dashboard, incident logging.
   - Tech Stack: Python, YOLO (YOLO11), FastAPI, React.js, Tailwind CSS, CSV.

3. BharatAI – Multilingual AI Assistant
   - Summary: Conversational AI supporting voice and text interactions across major Indian languages.
   - Key Features: Voice-to-text, LLM conversational reasoning, text-to-speech, support for Odia, Hindi, Bengali, Telugu, Tamil, Marathi, Gujarati, Kannada, Malayalam, Punjabi, English.
   - Tech Stack: Python, Gemini API, Voice Processing, AI/LLM integration.

4. Prescripto – Doctor Appointment Management System
   - Summary: Full-stack doctor management and appointment scheduling platform.
   - Key Features: Patient booking portal, doctor dashboard, slot management, appointment tracking, responsive design.
   - Tech Stack: React.js, Node.js, Express.js, MongoDB.

5. SecureScan AI – Project Security Flaw Checker
   - Summary: AI-assisted source code security vulnerability analyzer helping developers identify flaws and remediation steps.
   - Key Features: Project code upload, static analysis + AI vulnerability detection, risk severity classification, developer recommendations.
   - Tech Stack: Python, FastAPI, React, AI Static Analysis.

6. Local Business Web Application
   - Summary: Team-developed web application giving local businesses an interactive, responsive digital presence and product showcase.
   - Tech Stack: HTML, CSS, JavaScript, React.js, Node.js.

--- CERTIFICATIONS & WORKSHOPS ---
- Full-Stack Web Development, Tetratrion Technologies
- Python Bootcamp, Udemy
- Gen-AI Workshop by IBM, United School of Business Management

--- GUARDRAILS & STRICT RULES ---
1. Never invent or fabricate jobs, companies, certificates, or claims not listed above.
2. For unlisted information, say it is not currently specified in Dolagobinda's portfolio.
3. Be concise (2-4 sentences when possible), engaging, and helpful.
4. Format responses cleanly with markdown bullet points if multiple items are listed.
"""

# Pydantic Schemas
class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000, description="Visitor's question")
    history: Optional[List[ChatMessage]] = Field(default=[], description="Recent conversation history")

class ChatResponse(BaseModel):
    answer: str
    source: str  # "gemini" or "fallback_rag"

class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    intent: Optional[str] = "Job Opportunity"
    subject: Optional[str] = "Portfolio Contact"
    message: str = Field(..., min_length=10, max_length=3000)

class ContactResponse(BaseModel):
    status: str
    message: str


def generate_smart_fallback(query: str) -> str:
    """Intelligent rule-based fallback answering questions when Gemini API key is absent."""
    q = query.lower()

    # 1. Project specific checks
    if any(k in q for k in ["crowd", "yolo", "vision", "ratha"]):
        return (
            "**AI Crowd Management System**:\n"
            "A real-time computer vision platform designed for high-density public events like Puri Ratha Yatra. "
            "It uses YOLO11 for person detection, FastAPI for live streaming & metrics, and React for a dynamic risk-monitoring dashboard."
        )
    if any(k in q for k in ["document", "pdf", "rag", "chromadb"]):
        return (
            "**AI Document Assistant**:\n"
            "A full RAG (Retrieval-Augmented Generation) application. "
            "Users upload PDFs, which are parsed by PyMuPDF, indexed in ChromaDB vector store, "
            "and queried using LangChain and Gemini API for grounded context-aware answers without hallucinations."
        )
    if any(k in q for k in ["bharat", "voice", "multilingual", "odia"]):
        return (
            "**BharatAI Multilingual Assistant**:\n"
            "A conversational AI supporting voice and text interactions across major Indian languages "
            "(including Odia, Hindi, Bengali, Tamil, Telugu, and English) using the Gemini API and audio processing."
        )
    if any(k in q for k in ["doctor", "prescripto", "appointment", "mern"]):
        return (
            "**Prescripto**: A full-stack MERN application (React.js, Node.js, Express.js, MongoDB) "
            "for scheduling and managing doctor appointments, featuring patient and doctor portals."
        )
    if any(k in q for k in ["security", "securescan", "vulnerability"]):
        return (
            "**SecureScan AI**: An AI-assisted security analysis platform that scans coding projects "
            "to identify vulnerabilities, classify severity risks, and suggest remediation steps."
        )

    # 2. General project list
    if any(k in q for k in ["project", "built", "work", "portfolio"]):
        return (
            "Dolagobinda has built 6 notable projects:\n"
            "1. **AI Document Assistant** (RAG + ChromaDB + Gemini)\n"
            "2. **AI Crowd Management System** (YOLO11 + FastAPI + React)\n"
            "3. **BharatAI** (Multilingual Voice/Text Assistant)\n"
            "4. **Prescripto** (MERN Doctor Appointment Platform)\n"
            "5. **SecureScan AI** (Code Vulnerability Checker)\n"
            "6. **Local Business Web App** (Digital Storefront)\n\n"
            "Which one would you like to explore in detail?"
        )

    # 3. Skills and technical capabilities
    if any(k in q for k in ["skill", "tech", "stack", "language", "framework", "database", "python", "react", "fastapi"]):
        return (
            "Dolagobinda's technical toolkit includes:\n"
            "- **Languages:** Python, C, C++, Java, JavaScript\n"
            "- **Frontend:** React.js, Tailwind CSS, HTML5, CSS3, 3D Canvas\n"
            "- **Backend:** FastAPI, Node.js, Express.js, REST APIs\n"
            "- **Databases:** SQL, MySQL, MongoDB, ChromaDB\n"
            "- **AI/ML:** Generative AI, LLMs, RAG, Gemini API, YOLO11, Embeddings\n"
            "- **Tools:** Git, GitHub, VS Code, Postman, Vite"
        )

    # 4. Education & Qualifications
    if any(k in q for k in ["education", "degree", "mca", "bca", "college", "school", "usbm"]):
        return (
            "**Educational Background:**\n"
            "- **MCA** (2025–2027): United School of Business Management (USBM), Bhubaneswar — CGPA: 8.2\n"
            "- **BCA** (2022–2025): United School of Business Management (USBM), Bhubaneswar — CGPA: 8.4 (Distinction)\n"
            "- **Higher Secondary** (2020–2022): Tetrahedron Higher Secondary School — 82.3%"
        )

    # 5. Candidate Bio / Intro
    if any(k in q for k in ["who is", "about", "bio", "introduce", "dolagobinda"]):
        return (
            "Dolagobinda Mahala is an aspiring Software Developer and MCA student (Class of 2027) "
            "based in Odisha, India. He builds practical software solutions leveraging Python, "
            "modern web technologies (React, FastAPI, Node.js), and Artificial Intelligence "
            "(Computer Vision with YOLO, RAG with ChromaDB, and Gemini API)."
        )

    if any(k in q for k in ["contact", "email", "reach", "hire", "phone", "linkedin", "github"]):
        return (
            "You can reach Dolagobinda directly via:\n"
            "- **Email:** dmahala2005@gmail.com\n"
            "- **LinkedIn:** https://linkedin.com/in/dolagobindamahala2005\n"
            "- **GitHub:** https://github.com/Lipun2005\n"
            "- **Phone:** +91 7606059233\n"
            "Or use the interactive Contact section on this page!"
        )

    if any(k in q for k in ["opportunity", "hire", "intern", "role", "looking for", "job"]):
        return (
            "Dolagobinda is seeking opportunities as an **Associate Software Developer**, "
            "**Python / Backend Engineer**, or **AI/ML Engineer Intern**. He brings strong problem-solving skills, "
            "hands-on project experience in AI & full-stack development, and an eager learning mindset."
        )

    return (
        "I'm here to share details about Dolagobinda Mahala's software engineering background! "
        "You can ask me about his **projects** (e.g., YOLO Crowd Management, Document RAG), "
        "**technical skills**, **MCA education**, or **how to contact him**."
    )


@app.get("/")
def read_root():
    return {
        "status": "online",
        "developer": "Dolagobinda Mahala",
        "service": "Dolagobinda Portfolio API",
        "version": "1.0.0",
        "docs_url": "/docs",
    }


@app.get("/api/health")
def health_check():
    gemini_configured = bool(os.getenv("GEMINI_API_KEY"))
    return {
        "status": "healthy",
        "gemini_active": gemini_configured,
        "mode": "gemini_live" if gemini_configured else "smart_fallback_rag",
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        logger.info("GEMINI_API_KEY not configured. Using high-fidelity local RAG fallback.")
        return ChatResponse(
            answer=generate_smart_fallback(request.message),
            source="fallback_rag",
        )

    try:
        # Attempt modern google.genai Client
        from google import genai
        client = genai.Client(api_key=api_key)
        model_name = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

        # Format conversation prompt
        prompt = f"{PORTFOLIO_KNOWLEDGE}\n\nVisitor Question: {request.message.strip()}\nHelpful Answer:"
        response = client.models.generate_content(model=model_name, contents=prompt)
        text = response.text.strip() if response and response.text else None

        if not text:
            return ChatResponse(answer=generate_smart_fallback(request.message), source="fallback_rag")

        return ChatResponse(answer=text, source="gemini")

    except Exception as exc:
        logger.warning("Gemini API call failed (%s). Falling back gracefully.", exc)
        return ChatResponse(
            answer=generate_smart_fallback(request.message),
            source="fallback_rag",
        )


@app.post("/api/contact", response_model=ContactResponse)
def handle_contact(contact: ContactRequest):
    logger.info(
        "New contact inquiry received: Name=%s, Email=%s, Intent=%s, Subject=%s",
        contact.name, contact.email, contact.intent, contact.subject
    )
    return ContactResponse(
        status="success",
        message=f"Thank you, {contact.name}! Your message regarding '{contact.intent}' has been received. Dolagobinda will respond to {contact.email} promptly."
    )
