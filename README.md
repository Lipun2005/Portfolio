# Premium AI-Powered 3D Personal Developer Portfolio

[![Developer](https://img.shields.io/badge/Developer-Dolagobinda%20Mahala-d4af37.svg)](https://github.com/Lipun2005)
[![Degree](https://img.shields.io/badge/MCA-Class%20of%202027-f59e0b.svg)](https://usbm.ac.in)
[![Frontend](https://img.shields.io/badge/Frontend-React%20%7C%20Vite%20%7C%203D%20Canvas-38bdf8.svg)](https://vitejs.dev)
[![Backend](https://img.shields.io/badge/Backend-Python%20%7C%20FastAPI-10b981.svg)](https://fastapi.tiangolo.com)
[![AI%20Engine](https://img.shields.io/badge/AI-Gemini%20API%20%7C%20RAG%20%7C%20YOLO11-a855f7.svg)](https://aistudio.google.com/)

A bespoke, production-ready personal developer portfolio built for **Dolagobinda Mahala**, an MCA student (expected graduation 2027) at United School of Business Management (USBM), Bhubaneswar, Odisha.

This digital experience communicates technical competence, engineering discipline, and practical AI/ML innovations across Computer Vision (YOLO11), Retrieval-Augmented Generation (RAG), and Full-Stack systems.

---

## 🌟 Key Highlights & Visual Architecture

- **Actual 3D Personal Portrait Integration**: Preserves Dolagobinda's transparent-background portrait with mouse-following 3D perspective tilt, smooth spring physics, ambient radial backlighting, and floating technology orbits.
- **Deep Obsidian & Muted Gold Aesthetics**: Refined color palette (`#070A10` deep charcoal, `#F6F3ED` warm cream, `#D4AF37` muted gold, `#F59E0B` amber) with glassmorphism, responsive grid, and zero template clichés.
- **Ambient 3D Particle Constellation**: Canvas-based ambient particle mesh responding gently to cursor movement while honoring `prefers-reduced-motion`.
- **Verified Portfolio Data**: Honest skill proficiency distinction ("Core Stack", "Project-Tested", "Exploring/Foundational") and real project implementations.

---

## 🤖 4 Integrated AI Capabilities

1. **Feature A – Ask My Portfolio AI (Floating Chatbot)**:
   - Conversational assistant embedded in the bottom-right corner.
   - Connected to FastAPI backend with Google Gemini API integration and an intelligent client-side RAG fallback engine.
   - Pre-loaded with verified portfolio knowledge (projects, technical skills, MCA education, contact details).
2. **Feature B – Smart Project Finder**:
   - Natural language search and category chips allowing visitors to find projects by capability (e.g., "Computer Vision / YOLO", "FastAPI", "Full-Stack MERN").
3. **Feature C – AI Resume Assistant**:
   - Interactive qualification explorer tailored for recruiters to quickly query competencies, academic scores (BCA: 8.4 CGPA, MCA: 8.2 CGPA), and role availability.
4. **Feature D – AI Contact Assistant**:
   - Intent-guided message composer (Job Opportunity, Internship, Collaboration, Freelance, Discussion) that generates tailored inquiries before transmission.

---

## 🛠️ Project Structure

```
portfolio/
├── frontend/
│   ├── public/
│   │   ├── profile-3d.png         # Dolagobinda's transparent portrait
│   │   └── resume.pdf             # Verified ATS resume PDF
│   ├── src/
│   │   ├── assets/
│   │   │   ├── profile-3d.png
│   │   │   └── resume.pdf
│   │   ├── components/
│   │   │   ├── Navbar.jsx               # Sticky glassmorphic header
│   │   │   ├── HeroPortrait3D.jsx       # 3D interactive portrait with physics
│   │   │   ├── BackgroundCanvas.jsx     # Ambient 2D/3D particle mesh
│   │   │   ├── SkillsSection.jsx        # Categorized tech showcase with levels
│   │   │   ├── ProjectsSection.jsx      # Filterable grid, search & architecture modal
│   │   │   ├── AIResumeAssistant.jsx    # Feature C: Recruiter query widget
│   │   │   ├── AIPortfolioAssistant.jsx # Feature A: Floating Gemini/RAG chatbot
│   │   │   ├── EducationTimeline.jsx    # MCA, BCA, intermediate & certifications
│   │   │   ├── ContactSection.jsx       # Feature D: AI contact form + verified links
│   │   │   └── Footer.jsx               # Back to top & copyright
│   │   ├── data/
│   │   │   └── portfolio.js             # CENTRALIZED CONFIGURATION FILE
│   │   ├── App.jsx                      # Master layout & sections flow
│   │   ├── main.jsx                     # React DOM entry point
│   │   └── styles.css                   # Custom obsidian & gold design system
│   ├── index.html                       # SEO & OpenGraph metadata
│   ├── package.json                     # Dependencies (React 18, Vite 8, Lucide)
│   └── .env.example
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py                      # FastAPI application with Gemini & RAG
│   ├── requirements.txt                 # FastAPI, Uvicorn, Python-dotenv, Pydantic
│   ├── .env.example                     # Gemini API configuration template
│   └── .env                             # Local environment variables
│
├── README.md                            # Comprehensive documentation
└── .gitignore                           # Git ignore rules
```

---

## ⚙️ Centralized Configuration (`frontend/src/data/portfolio.js`)

You can update any link, description, or credential in a single file without touching component code:

```javascript
export const profile = {
  name: "Dolagobinda Mahala",
  email: "dmahala2005@gmail.com",
  phone: "+91 7606059233",
  linkedin: "https://linkedin.com/in/dolagobindamahala2005",
  github: "https://github.com/Lipun2005",
  resumePath: "/resume.pdf",
  profilePhoto: "/profile-3d.png",
  // ...
};
```

---

## 🚀 Local Development Setup

### Prerequisites
- **Node.js**: v20.19.0+ (or v22.12.0+), required by Vite 8
- **Python**: v3.10 or higher
- **Git**

### 1. Frontend Setup
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```
The frontend will start at `http://localhost:5173`.

### 2. Backend Setup
```bash
# Navigate to the backend directory
cd backend

# Create and activate a Python virtual environment
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# Install backend dependencies
pip install -r requirements.txt

# Configure environment variables
# Copy .env.example to .env and add your Gemini API key:
# GEMINI_API_KEY=AIzaSy...

# Start the FastAPI server
uvicorn app.main:app --reload --port 8000
```
The backend API documentation will be available at `http://localhost:8000/docs`.

> **Note on AI Offline Mode**: If no `GEMINI_API_KEY` is provided, the backend and frontend automatically engage an intelligent, high-fidelity local RAG engine. The chatbot will answer questions about Dolagobinda's verified projects, stack, and credentials without failing.

---

## 🌐 Production Deployment

### Frontend Deployment (Vercel)
1. Push this repository to GitHub under `https://github.com/Lipun2005/portfolio`.
2. Go to [Vercel Dashboard](https://vercel.com) and click **Add New Project**.
3. Select your repository.
4. Set **Root Directory** to `frontend`.
5. Set **Build Command** to `npm run build` and **Output Directory** to `dist`.
6. Add environment variable:
   - `VITE_API_URL` (optional until the backend is deployed): the public URL of your FastAPI backend (e.g. `https://your-portfolio-api.onrender.com`). Leave it unset to use the built-in client-side portfolio Q&A fallback.
7. Click **Deploy**.

### Backend Deployment (Render)
1. Go to [Render Dashboard](https://render.com) and click **New + > Web Service**.
2. Connect your GitHub repository.
3. Configure the service:
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. In **Environment Variables**, add:
   - `GEMINI_API_KEY`: Your Google Gemini API key from Google AI Studio.
   - `FRONTEND_URL`: Your exact Vercel frontend origin (for example, `https://your-project.vercel.app`).
   - `ALLOW_ALL_ORIGINS`: `false` (recommended; the backend allows local development origins plus `FRONTEND_URL`).
5. Click **Create Web Service**.

---

## 📂 Verified Projects Documented

| # | Project Name | Primary Technologies | Key Focus |
|---|---|---|---|
| **01** | **AI Document Assistant** | Python, FastAPI, ChromaDB, LangChain, Gemini API | RAG PDF intelligence & semantic retrieval |
| **02** | **AI Crowd Management System** | Python, YOLO11, FastAPI, React.js, Tailwind | Real-time crowd density & Puri Ratha Yatra risk telemetry |
| **03** | **BharatAI Multilingual Assistant** | Python, Gemini API, Voice Processing, gTTS | Speech & text across 10+ Indian languages |
| **04** | **Prescripto Doctor Appointment System** | React.js, Node.js, Express.js, MongoDB | MERN healthcare booking & doctor management |
| **05** | **SecureScan AI** | Python, FastAPI, React.js, Gemini API | Automated source code security vulnerability audit |
| **06** | **Local Business Web Platform** | React.js, Node.js, Express.js, CSS3 | Collaborative responsive business digital presence |

---

## 👤 Developer Profile

- **Name**: Dolagobinda Mahala
- **Location**: Odisha, India
- **Education**: Master of Computer Applications (MCA) — USBM (Class of 2027)
- **Undergraduate**: Bachelor of Computer Applications (BCA) — USBM (CGPA: 8.4)
- **Email**: [dmahala2005@gmail.com](mailto:dmahala2005@gmail.com)
- **LinkedIn**: [linkedin.com/in/dolagobindamahala2005](https://linkedin.com/in/dolagobindamahala2005)
- **GitHub**: [github.com/Lipun2005](https://github.com/Lipun2005)
- **Phone**: +91 7606059233
