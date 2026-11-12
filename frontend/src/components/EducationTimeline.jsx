import { educationList, certifications } from "../data/portfolio";
import { GraduationCap, Award, Calendar, MapPin, CheckCircle, Sparkles } from "lucide-react";

export default function EducationTimeline() {
  return (
    <section className="section-container" id="education">
      <div className="section-header">
        <span className="section-eyebrow">04 / ACADEMIC FOUNDATION</span>
        <h2 className="section-title">
          Education & <span className="text-gradient-gold">Continuous Growth</span>.
        </h2>
        <p className="section-subtitle">
          My academic trajectory across Computer Applications, foundational algorithms,
          and specialized industry training.
        </p>
      </div>

      <div className="education-timeline-layout">
        {/* Left Column: Formal Education */}
        <div className="timeline-column">
          <div className="column-header">
            <GraduationCap size={22} className="text-amber-400" />
            <h3 className="column-title">Formal Higher Education</h3>
          </div>

          <div className="timeline-track">
            {educationList.map((item, index) => (
              <div key={index} className="timeline-node">
                <div className="node-marker">
                  <div className="marker-dot" />
                  <div className="marker-line" />
                </div>

                <div className="node-content-card">
                  <div className="node-header">
                    <span className="node-period">
                      <Calendar size={13} className="inline mr-1" />
                      {item.period}
                    </span>
                    <span className="node-score-badge">{item.score}</span>
                  </div>

                  <h4 className="node-degree">{item.degree}</h4>
                  <div className="node-sub-info">
                    <span>{item.institution}</span>
                    <span className="text-slate-500">·</span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <MapPin size={12} /> {item.location}
                    </span>
                  </div>

                  <p className="node-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Industry Certifications & Workshops */}
        <div className="timeline-column">
          <div className="column-header">
            <Award size={22} className="text-sky-400" />
            <h3 className="column-title">Certifications & Specialized Workshops</h3>
          </div>

          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <div className="cert-icon-wrapper">
                  <Sparkles size={18} className="text-amber-400" />
                </div>
                <div className="cert-details">
                  <span className="cert-type">{cert.type}</span>
                  <h4 className="cert-title">{cert.title}</h4>
                  <span className="cert-issuer">{cert.issuer}</span>
                  <div className="cert-footer">
                    <span className="cert-verified">
                      <CheckCircle size={12} className="text-emerald-400 inline mr-1" />
                      {cert.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Engineering Principles Card */}
            <div className="principles-card">
              <h4 className="principles-title">Core Development Philosophy</h4>
              <ul className="principles-list">
                <li>
                  <b>01. Applied Pragmatism:</b> Write software that solves tangible problems before chasing complexity.
                </li>
                <li>
                  <b>02. Relentless Curiosity:</b> Explore emerging paradigms (LLMs, multi-modal systems, vector search) by building hands-on prototypes.
                </li>
                <li>
                  <b>03. Code Craftsmanship:</b> Prioritize clean architecture, strict typing, and defensive exception handling.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
