import { useState, useEffect, useRef } from "react";
import { Menu, X, Send } from "lucide-react";
import { allProjects } from "./Projects";

const links = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects", String(allProjects.length)],
  ["Education", "education"],
  ["Contact", "contact"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const handlePointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header ref={navRef} className={`navbar${scrolled ? " scrolled" : ""}`}>
      <a className="logo" href="#home" onClick={closeMenu}>
        <div className="logo-avatar">SH</div>
        <span className="logo-text">
          SAMADHI<span className="logo-accent">.DEV</span>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, target, badge]) => (
          <a key={target} href={`#${target}`} className="nav-link">
            <span>{label}</span>
            {badge && <span className="nav-badge">{badge}</span>}
          </a>
        ))}
      </nav>

      <a className="nav-button" href="#contact">
        <span>Hire Me</span>
        <Send size={14} />
      </a>

      <button
        className="mobile-menu-button"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, target, badge]) => (
            <a key={target} href={`#${target}`} onClick={closeMenu}>
              <span>{label}</span>
              {badge && <span className="nav-badge">{badge}</span>}
            </a>
          ))}
          <a href="#contact" className="mobile-contact-btn" onClick={closeMenu}>
            <span>Get in touch</span>
            <Send size={15} />
          </a>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
