
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          NEX<span>WRLD</span><i>.</i>
        </a>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#contact" className="nav-cta">
          LET'S TALK <span>↗</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <style>{`
        .navbar {
          width: 100%;
          height: 84px;
          padding: 0 7%;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 1000;

          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;

          background: rgba(5, 9, 20, 0.90);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(125, 160, 220, 0.15);
        }

        /* LOGO */

        .nav-logo {
          justify-self: start;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 25px;
          font-weight: 800;
          letter-spacing: -1.5px;
          color: #ffffff;
          text-decoration: none;
          white-space: nowrap;
        }

        .nav-logo span {
          color: #65a0ff;
        }

        .nav-logo i {
          color: #3478f6;
          font-style: normal;
        }

        /* CENTER NAVIGATION */

        .nav-links {
          grid-column: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 38px;
          white-space: nowrap;
        }

        .nav-links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #aab5c8;
          font-family: 'Instrument Sans', sans-serif;
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          padding: 12px 0;
          transition: color 0.25s ease;
        }

        .nav-links a:hover {
          color: #65a0ff;
        }

        /* LET'S TALK BUTTON */

        .nav-cta {
          grid-column: 3;
          justify-self: end;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;

          padding: 17px 30px;
          min-width: 150px;
          min-height: 52px;

          border: 1px solid #3478f6;
          border-radius: 5px;

          color: #ffffff;
          font-family: 'Instrument Sans', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          text-decoration: none;
          white-space: nowrap;

          transition: all 0.25s ease;
        }

        .nav-cta:hover {
          background: #3478f6;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(52, 120, 246, 0.2);
        }

        /* MOBILE MENU */

        .menu-toggle {
          display: none;
          justify-self: end;
          width: 42px;
          height: 42px;
          border: 1px solid rgba(125, 160, 220, 0.2);
          border-radius: 4px;
          background: transparent;
          color: white;
          font-size: 20px;
          cursor: pointer;
        }

        @media (max-width: 850px) {
          .navbar {
            height: 74px;
            padding: 0 6%;
            display: flex;
            justify-content: space-between;
          }

          .menu-toggle {
            display: block;
          }

          .nav-links {
            position: absolute;
            top: 74px;
            left: 0;
            width: 100%;
            display: none;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            gap: 0;
            padding: 15px 6% 25px;
            background: rgba(5, 9, 20, 0.98);
            border-bottom: 1px solid rgba(125, 160, 220, 0.15);
          }

          .nav-links.nav-open {
            display: flex;
          }

          .nav-links a {
            width: 100%;
            justify-content: flex-start;
            padding: 16px 0;
            border-bottom: 1px solid rgba(125, 160, 220, 0.08);
            font-size: 16px;
          }

          .nav-cta {
            display: none;
          }
        }

        @media (max-width: 400px) {
          .nav-logo {
            font-size: 22px;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
