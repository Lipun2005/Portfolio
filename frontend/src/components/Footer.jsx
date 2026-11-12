import { profile } from "../data/portfolio";
import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        {/* Top Tier */}
        <div className="footer-top-row">
          <div className="footer-brand-box">
            <div className="footer-logo">
              <span className="logo-badge">DM</span>
              <span className="footer-name">{profile.name}</span>
            </div>
            <p className="footer-tagline">
              Turning Ideas Into Intelligent Digital Experiences. MCA Class of 2027.
            </p>
          </div>

          <div className="footer-nav-columns">
            <div className="footer-links-group">
              <span className="footer-links-heading">Explore</span>
              <a href="#about" className="footer-link">About</a>
              <a href="#skills" className="footer-link">Technical Skills</a>
              <a href="#projects" className="footer-link">Projects</a>
              <a href="#education" className="footer-link">Education</a>
              <a href="#contact" className="footer-link">Contact</a>
            </div>

            <div className="footer-links-group">
              <span className="footer-links-heading">Social & Code</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="footer-link">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">
                LinkedIn ↗
              </a>
              <a href={`mailto:${profile.email}`} className="footer-link">
                Email Directly ↗
              </a>
              <a href={profile.resumePath} download="Dolagobinda_Mahala_Resume.pdf" className="footer-link">
                Resume PDF ↗
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            © {new Date().getFullYear()} {profile.name}. All verified projects & code engineered with passion.
          </p>

          <button onClick={scrollToTop} className="btn-back-to-top" aria-label="Back to top">
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
