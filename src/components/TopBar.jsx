import {
  FaEnvelope,
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import "../styles/TopBar.css";

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-container">

        {/* LEFT SIDE */}
        <div className="topbar-left">

          {/* Email */}
          <a
            href="mailto:shoaibshakeel293@gmail.com"
            className="topbar-link"
          >
            <FaEnvelope />
            <span>shoaibshakeel293@gmail.com</span>
          </a>

          {/* Phone */}
          <a
            href="tel:+923153400086"
            className="topbar-link phone-link"
          >
            <FaPhoneAlt />
            <span>+92 315 3400086</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/923153400086"
            target="_blank"
            rel="noreferrer"
            className="topbar-whatsapp"
          >
            <FaWhatsapp />
            <span>WhatsApp</span>
          </a>

        </div>

        {/* RIGHT SIDE */}
        <div className="topbar-social">

          {/* GitHub */}
          <a
            href="https://github.com/shoaibshakeel00"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/shoaib-shah67"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>
    </div>
  );
}

export default TopBar;