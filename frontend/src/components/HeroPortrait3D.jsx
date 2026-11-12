import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { Sparkles, Terminal, Eye, Layers, Brain } from "lucide-react";

export default function HeroPortrait3D() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeBadge, setActiveBadge] = useState(null);

  useEffect(() => {
    const card = cardRef.current;
    const container = containerRef.current;
    if (!card || !container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animationFrame;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      // Max tilt degrees
      targetX = -y * 14; // Pitch
      targetY = x * 16;  // Yaw
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    // Smooth lerp physics
    const loop = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      card.style.transform = `perspective(1000px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg) scale3d(${isHovered ? 1.02 : 1}, ${isHovered ? 1.02 : 1}, 1)`;

      animationFrame = requestAnimationFrame(loop);
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    loop();

    return () => {
      cancelAnimationFrame(animationFrame);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [isHovered]);

  const floatingBadges = [
    {
      id: "ai",
      title: "Generative AI & RAG",
      icon: <Brain size={14} className="text-amber-400" />,
      tag: "Gemini + ChromaDB",
      positionClass: "badge-top-left",
    },
    {
      id: "python",
      title: "Python & FastAPI",
      icon: <Terminal size={14} className="text-sky-400" />,
      tag: "Async REST APIs",
      positionClass: "badge-top-right",
    },
    {
      id: "vision",
      title: "YOLO11 Computer Vision",
      icon: <Eye size={14} className="text-emerald-400" />,
      tag: "Real-time Detection",
      positionClass: "badge-bottom-left",
    },
    {
      id: "fullstack",
      title: "React & Modern UI",
      icon: <Layers size={14} className="text-purple-400" />,
      tag: "Interactive 3D Web",
      positionClass: "badge-bottom-right",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="hero-3d-stage"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="3D Interactive Portrait of Dolagobinda Mahala"
    >
      {/* Dynamic Ambient Glow Behind Portrait */}
      <div className="ambient-glow" aria-hidden="true" />
      <div className="ambient-orbit-ring" aria-hidden="true" />
      <div className="ambient-grid" aria-hidden="true" />

      {/* 3D Tilting Card Container */}
      <div ref={cardRef} className="portrait-3d-card">
        {/* Layered Lighting Highlight */}
        <div className="specular-sheen" aria-hidden="true" />

        {/* Dolagobinda's Actual Photograph */}
        <div className="photo-wrapper">
          <img
            src={profile.profilePhoto}
            alt="Dolagobinda Mahala wearing navy formal suit and striped tie"
            className="portrait-image"
            loading="eager"
            onError={(e) => {
              // Fallback to assets path if public root path differs
              if (e.target.src.indexOf("/src/assets/") === -1) {
                e.target.src = "/src/assets/profile-3d.png";
              }
            }}
          />
        </div>

        {/* Floating Interactive Technology Badges */}
        {floatingBadges.map((badge, idx) => (
          <div
            key={badge.id}
            className={`floating-tech-badge ${badge.positionClass} ${
              activeBadge === badge.id ? "active" : ""
            }`}
            style={{ animationDelay: `${idx * 0.75}s` }}
            onMouseEnter={() => setActiveBadge(badge.id)}
            onMouseLeave={() => setActiveBadge(null)}
          >
            <div className="badge-icon-box">{badge.icon}</div>
            <div className="badge-text-box">
              <span className="badge-title">{badge.title}</span>
              <span className="badge-sub">{badge.tag}</span>
            </div>
          </div>
        ))}

        {/* Verification Status Pill */}
        <div className="portrait-status-pill">
          <span className="status-dot-pulse" />
          <span className="status-text">Dolagobinda Mahala · Verified Identity</span>
        </div>
      </div>
    </div>
  );
}
