import { useState, useMemo } from "react";
import { projects, projectCategories, smartSearchQueries } from "../data/portfolio";
import {
  Search,
  ExternalLink,
  Github,
  Sparkles,
  ArrowUpRight,
  Layers,
  ChevronRight,
  X,
  CheckCircle,
  Cpu,
} from "lucide-react";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        activeCategory === "All Projects" || p.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesQuery =
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        p.stack.some((tech) => tech.toLowerCase().includes(q));

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="section-container" id="projects">
      <div className="section-header">
        <span className="section-eyebrow">03 / VERIFIED PORTFOLIO</span>
        <h2 className="section-title">
          Selected <span className="text-gradient-gold">Engineering Projects</span>.
        </h2>
        <p className="section-subtitle">
          Real-world applications spanning Computer Vision, Retrieval-Augmented Generation,
          Multilingual LLMs, and Full-Stack systems. Built with engineering rigor.
        </p>
      </div>

      {/* Smart Search & Filter Toolbar */}
      <div className="projects-toolbar">
        {/* Category Filter Pills */}
        <div className="category-filter-pills">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`cat-pill ${activeCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input Box */}
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by project title, keyword, or tech (e.g. YOLO, FastAPI, RAG)..."
            className="search-input"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="search-clear-btn">
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Smart Project Finder Suggestions (Feature B) */}
      <div className="smart-finder-row">
        <span className="smart-finder-label">
          <Sparkles size={13} className="text-amber-400" />
          Smart Finder:
        </span>
        {smartSearchQueries.map((item) => (
          <button
            key={item.label}
            onClick={() => {
              setSearchQuery(item.query);
              setActiveCategory("All Projects");
            }}
            className="smart-finder-chip"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="project-card"
            onClick={() => setSelectedProject(project)}
          >
            {/* Project Header Banner */}
            <div className="project-card-header">
              <div className="project-badge-group">
                <span className="project-number">{project.number}</span>
                <span className="project-category-badge">{project.badge}</span>
              </div>
              <span className="project-symbol">{project.symbol}</span>
            </div>

            {/* Project Card Content */}
            <div className="project-card-body">
              <h3 className="project-title">
                {project.title}
                <ArrowUpRight size={18} className="project-arrow" />
              </h3>
              <p className="project-desc">{project.shortDesc}</p>

              {/* Technology Badges */}
              <div className="project-stack-tags">
                {project.stack.slice(0, 4).map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="tech-tag-more">+{project.stack.length - 4}</span>
                )}
              </div>
            </div>

            {/* Project Card Footer */}
            <div className="project-card-footer">
              <button
                className="btn-project-details"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(project);
                }}
              >
                <span>View Architecture</span>
                <ChevronRight size={14} />
              </button>

              <div className="project-quick-links" onClick={(e) => e.stopPropagation()}>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quick-icon-link"
                    title="View GitHub Repository"
                  >
                    <Github size={16} />
                  </a>
                ) : (
                  <span className="quick-icon-disabled" title="GitHub link being added">
                    <Github size={16} />
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quick-icon-link"
                    title="Live Preview"
                  >
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <span className="badge-coming-soon" title="Deployment in progress">
                    Coming Soon
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="empty-projects-state">
          <p>No projects matched your criteria "{searchQuery}".</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All Projects");
            }}
            className="btn-reset-filters"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Comprehensive Project Details Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project modal"
            >
              <X size={20} />
            </button>

            <div className="modal-header">
              <span className="modal-eyebrow">PROJECT {selectedProject.number} · {selectedProject.badge}</span>
              <h2 className="modal-title">{selectedProject.title}</h2>
              <p className="modal-desc">{selectedProject.fullDesc}</p>
            </div>

            {/* Architecture Pipeline Flow */}
            {selectedProject.architecture && (
              <div className="modal-section">
                <h4 className="modal-section-title">
                  <Cpu size={16} className="text-amber-400 inline mr-2" />
                  System Architecture & Pipeline Flow
                </h4>
                <div className="architecture-box">
                  <code>{selectedProject.architecture}</code>
                </div>
              </div>
            )}

            {/* Key Features Checklist */}
            <div className="modal-section">
              <h4 className="modal-section-title">
                <CheckCircle size={16} className="text-emerald-400 inline mr-2" />
                Key Features & Engineering Highlights
              </h4>
              <ul className="modal-features-list">
                {selectedProject.features.map((feat, idx) => (
                  <li key={idx} className="modal-feature-item">
                    <span className="feature-bullet">✦</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Tech Stack */}
            <div className="modal-section">
              <h4 className="modal-section-title">Technologies & Frameworks</h4>
              <div className="modal-tags-grid">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="modal-tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="modal-footer-actions">
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-btn-primary"
                >
                  <Github size={16} />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="modal-btn-disabled">
                  <Github size={16} />
                  <span>Repository URL Pending</span>
                </span>
              )}

              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-btn-secondary"
                >
                  <ExternalLink size={16} />
                  <span>Live Website</span>
                </a>
              ) : (
                <span className="modal-badge-coming-soon">
                  Live Deployment: Coming Soon
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
