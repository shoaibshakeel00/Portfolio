import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
  FaArrowUp,
  FaHeart,
  FaCode,
} from "react-icons/fa";

function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="modern-footer">

      {/* Top Glow */}
      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>

      <div className="container position-relative">

        {/* ================= TOP ================= */}
        <div className="footer-top">

          <div className="footer-brand">

            <div className="footer-logo">
              S<span>.</span>
            </div>

            <div>
              <h3>Shoaib Shah</h3>

              <p>
                Frontend Developer | React Developer
                <br />
                MERN Stack Learner
              </p>
            </div>

          </div>

          {/* Social */}
          <div className="footer-social">

            <a
              href="https://github.com/shoaibshakeel00"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="footer-social-btn"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/shoaib-shah67"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="footer-social-btn"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:shoaibshakeel293@gmail.com"
              aria-label="Email"
              className="footer-social-btn"
            >
              <FaEnvelope />
            </a>

            <a
              href="https://wa.me/923153400086"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="footer-social-btn"
            >
              <FaWhatsapp />
            </a>

          </div>

        </div>

        <div className="footer-line"></div>

        {/* ================= CONTENT ================= */}
        <div className="row footer-content">

          {/* About */}
          <div className="col-lg-5 col-md-6 mb-4">

            <h5 className="footer-heading">
              About Me
            </h5>

            <p className="footer-text">
              I build modern, responsive and user-friendly
              web applications using React, JavaScript and
              modern web technologies.
            </p>

            <div className="footer-tech">
              <span>
                <FaCode />
              </span>

              <span>
                Building the web, one component at a time.
              </span>
            </div>

          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-3 col-6 mb-4">

            <h5 className="footer-heading">
              Quick Links
            </h5>

            <ul className="footer-links">

              <li>
                <button onClick={() => scrollToSection("home")}>
                  Home
                </button>
              </li>

              <li>
                <button onClick={() => scrollToSection("about")}>
                  About
                </button>
              </li>

              <li>
                <button onClick={() => scrollToSection("skills")}>
                  Skills
                </button>
              </li>

              <li>
                <button onClick={() => scrollToSection("projects")}>
                  Projects
                </button>
              </li>

            </ul>

          </div>

          {/* Explore */}
          <div className="col-lg-4 col-md-3 col-6 mb-4">

            <h5 className="footer-heading">
              Explore
            </h5>

            <ul className="footer-links">

              <li>
                <button
                  onClick={() => scrollToSection("experience")}
                >
                  Experience
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("education")}
                >
                  Education
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("certifications")}
                >
                  Certifications
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                >
                  Contact
                </button>
              </li>

            </ul>

          </div>

        </div>

        <div className="footer-line"></div>

        {/* ================= BOTTOM ================= */}
        <div className="footer-bottom">

          <p>
            © 2026 <strong>Shoaib Shah</strong>. All Rights Reserved.
          </p>

          <p className="made-with">
            Made with
            <FaHeart className="heart-icon" />
            using React
          </p>

          <button
            className="top-btn"
            onClick={scrollTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;