import { useState, useEffect } from "react";
import { profile } from "../data/portfolio";
import { Menu, X, Download, MessageSquare, Sparkles, ArrowUpRight } from "lucide-react";

export default function Navbar({ onOpenChat }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "AI Features", href: "#ai-features" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className={`navbar-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Brand Monogram */}
        <a href="#home" className="brand-logo" aria-label="Dolagobinda Mahala Portfolio">
          <span className="logo-badge">DM</span>
          <div className="logo-text-group">
            <span className="logo-name">Dolagobinda</span>
            <span className="logo-sub">Software Developer</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="navbar-actions">
          {/* Ask AI Trigger */}
          <button
            onClick={onOpenChat}
            className="btn-nav-ai"
            title="Open Portfolio AI Assistant"
          >
            <Sparkles size={14} className="text-amber-400" />
            <span>Ask AI</span>
          </button>

          {/* Download Resume */}
          <a
            href={profile.resumePath}
            download="Dolagobinda_Mahala_Resume.pdf"
            className="btn-nav-resume"
            title="Download verified resume PDF"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Resume</span>
          </a>

          {/* Let's Talk CTA */}
          <a href="#contact" className="btn-nav-cta">
            <span>Let's Talk</span>
            <ArrowUpRight size={14} />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <nav className="mobile-nav-links">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="mobile-nav-item"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mobile-drawer-footer">
            <a
              href={profile.resumePath}
              download="Dolagobinda_Mahala_Resume.pdf"
              className="mobile-resume-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Download size={16} /> Download Resume PDF
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenChat) onOpenChat();
              }}
              className="mobile-ai-btn"
            >
              <Sparkles size={16} /> Launch AI Assistant
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
