import { useEffect, useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaBars,
  FaTimes,
  FaDownload,
  FaChevronDown,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaCertificate,
  FaComments,
} from "react-icons/fa";

import ThemeToggle from "./ThemeToggle";
import logo from "../assets/logo.png";

function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = document.querySelectorAll("section[id]");
      let currentSection = "home";

      sections.forEach((section) => {
        const offset = section.offsetTop - 180;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (
          window.scrollY >= offset &&
          window.scrollY < offset + height
        ) {
          currentSection = id;
        }
      });

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLinkClick = (id) => {
    setActive(id);
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    handleLinkClick(id);
  };

  const moreSections = [
    {
      id: "skills",
      title: "Skills",
      description: "Technical expertise",
      icon: <FaCode />,
    },
    {
      id: "experience",
      title: "Experience",
      description: "Professional journey",
      icon: <FaBriefcase />,
    },
    {
      id: "education",
      title: "Education",
      description: "Academic journey",
      icon: <FaGraduationCap />,
    },
    {
      id: "certifications",
      title: "Certifications",
      description: "Achievements & training",
      icon: <FaCertificate />,
    },
    {
      id: "feedback",
      title: "Feedback",
      description: "Client & visitor feedback",
      icon: <FaComments />,
    },
  ];

  const isMoreActive = moreSections.some(
    (item) => item.id === active
  );

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top custom-navbar ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="container">

        {/* ================= LOGO ================= */}

        <a
          className="navbar-brand logo-head"
          href="#home"
          onClick={() => handleLinkClick("home")}
        >
          <img
            src={logo}
            alt="Shoaib Shah"
            className="logo-img"
          />

          <div className="logo-text">
            <span className="first-name">Shoaib</span>
            <span className="last-name">Shah</span>
          </div>
        </a>

        {/* ================= MOBILE BUTTON ================= */}

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navbar-menu"
          onClick={() => {
            setMenuOpen((prev) => !prev);
            setDropdownOpen(false);
          }}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* ================= MENU ================= */}

        <div
          id="portfolio-navbar-menu"
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            {/* HOME */}

            <li className="nav-item">
              <a
                href="#home"
                className={`nav-link ${
                  active === "home" ? "active-link" : ""
                }`}
                onClick={() => handleLinkClick("home")}
              >
                Home
              </a>
            </li>

            {/* ABOUT */}

            <li className="nav-item">
              <a
                href="#about"
                className={`nav-link ${
                  active === "about" ? "active-link" : ""
                }`}
                onClick={() => handleLinkClick("about")}
              >
                About
              </a>
            </li>

            {/* PROJECTS */}

            <li className="nav-item">
              <a
                href="#projects"
                className={`nav-link ${
                  active === "projects" ? "active-link" : ""
                }`}
                onClick={() => handleLinkClick("projects")}
              >
                Projects
              </a>
            </li>

            {/* ================= MORE DROPDOWN ================= */}

            <li
              className={`nav-item dropdown-wrapper ${
                dropdownOpen ? "dropdown-active" : ""
              }`}
            >
              <button
                type="button"
                className={`nav-link more-btn ${
                  isMoreActive ? "active-link" : ""
                }`}
                onClick={() =>
                  setDropdownOpen((prev) => !prev)
                }
              >
                <span>More</span>

                <FaChevronDown
                  className={`dropdown-arrow ${
                    dropdownOpen ? "rotate-arrow" : ""
                  }`}
                />
              </button>

              {/* DROPDOWN */}

              <div
                className={`custom-dropdown ${
                  dropdownOpen ? "show-dropdown" : ""
                }`}
              >
                {moreSections.map((item) => (
                  <button
                    type="button"
                    className="dropdown-item-custom"
                    key={item.id}
                    onClick={() =>
                      scrollToSection(item.id)
                    }
                  >
                    <span className="dropdown-icon">
                      {item.icon}
                    </span>

                    <span className="dropdown-text">
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>
                  </button>
                ))}
              </div>
            </li>

            {/* CONTACT */}

            <li className="nav-item">
              <a
                href="#contact"
                className={`nav-link ${
                  active === "contact" ? "active-link" : ""
                }`}
                onClick={() => handleLinkClick("contact")}
              >
                Contact
              </a>
            </li>

            {/* ================= SOCIAL ================= */}

            <li className="nav-item social-wrapper">

              <a
                href="https://github.com/shoaibshakeel00"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/shoaib-shah67"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

            </li>

            {/* ================= CV ================= */}

            <li className="nav-item">
              <a
                href="/resume.pdf"
                download
                className="btn cv-btn"
              >
                <FaDownload />
                <span>CV</span>
              </a>
            </li>

            {/* ================= THEME ================= */}

            <li className="nav-item theme-item">
              <ThemeToggle />
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;