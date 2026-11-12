import { useState, useMemo } from "react";
import { skillCategories } from "../data/portfolio";
import {
  Code,
  Layout,
  Server,
  Database,
  Sparkles,
  Wrench,
  CheckCircle2,
  BookOpen,
  Compass,
} from "lucide-react";

const iconMap = {
  code: Code,
  layout: Layout,
  server: Server,
  database: Database,
  sparkles: Sparkles,
  tool: Wrench,
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = useMemo(() => [
    { id: "all", name: "All Categories" },
    ...skillCategories.map((c) => ({ id: c.id, name: c.name })),
  ], []);

  const displayedCategories = useMemo(() => {
    if (activeCategory === "all") return skillCategories;
    return skillCategories.filter((c) => c.id === activeCategory);
  }, [activeCategory]);

  const getLevelBadgeClass = (level) => {
    switch (level) {
      case "Core Stack":
      case "Daily Driver":
        return "badge-level-core";
      case "Project-Tested":
      case "Core Focus":
        return "badge-level-tested";
      default:
        return "badge-level-exploring";
    }
  };

  return (
    <section className="section-container" id="skills">
      <div className="section-header">
        <span className="section-eyebrow">02 / TECHNICAL TOOLKIT</span>
        <h2 className="section-title">
          Engineered for <span className="text-gradient-gold">Precision & Impact</span>.
        </h2>
        <p className="section-subtitle">
          An honest, project-tested inventory of the languages, frameworks, and AI systems I build with.
          Distinguished between primary production tools and technologies currently being mastered.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="skills-tabs-container">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`skill-tab-pill ${activeCategory === cat.id ? "active" : ""}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="skills-category-list">
        {displayedCategories.map((cat) => {
          const IconComponent = iconMap[cat.icon] || Code;
          return (
            <div key={cat.id} className="skill-category-card">
              <div className="skill-category-header">
                <div className="category-icon-wrapper">
                  <IconComponent size={20} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="category-title">{cat.name}</h3>
                  <span className="category-count">{cat.skills.length} Technologies</span>
                </div>
              </div>

              <div className="skill-items-grid">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="skill-card-inner">
                    <div className="skill-top-row">
                      <span className="skill-name">{skill.name}</span>
                      <span className={`skill-level-badge ${getLevelBadgeClass(skill.level)}`}>
                        {skill.level}
                      </span>
                    </div>
                    <p className="skill-context">{skill.context}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Honest Skill Legend */}
      <div className="skills-legend-bar">
        <div className="legend-item">
          <span className="legend-dot bg-amber-400" />
          <span><b>Core Stack:</b> Primary daily tools used in production architectures</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot bg-sky-400" />
          <span><b>Project-Tested:</b> Implemented in verified functional systems (YOLO, RAG, etc.)</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot bg-purple-400" />
          <span><b>Foundational / Exploring:</b> Studied in MCA coursework & actively practicing</span>
        </div>
      </div>
    </section>
  );
}
