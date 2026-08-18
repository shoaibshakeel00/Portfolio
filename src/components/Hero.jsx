import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaDownload,
  FaArrowRight,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { SiJavascript, SiMongodb, SiExpress } from "react-icons/si";

import mernProfile from "../assets/HeroSlides/mern-profile.webp";
import reactSlide from "../assets/HeroSlides/react.svg";
import mernSlide from "../assets/HeroSlides/mern.svg";

const slides = [
  {
    image: mernProfile,
    eyebrow: "01 / PROFILE",
    title: "Software Engineer",
    text: "Modern interfaces, clean code and responsive web experiences built with a developer-first mindset.",
    accent: "React • JavaScript • UI",
  },
  {
    image: reactSlide,
    eyebrow: "02 / FRONTEND",
    title: "React & Frontend Developer",
    text: "Interactive, responsive and polished interfaces with reusable React components, animations and modern CSS.",
    accent: "React • Bootstrap • JavaScript",
  },
  {
    image: mernSlide,
    eyebrow: "03 / FULL STACK",
    title: "MERN Stack Developer",
    text: "Full-stack applications connecting beautiful frontends with APIs, databases, authentication and dashboards.",
    accent: "MongoDB • Express • Node.js",
  },
];

function Hero() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const nextSlide = () => setSlide((current) => (current + 1) % slides.length);
  const prevSlide = () =>
    setSlide((current) => (current - 1 + slides.length) % slides.length);

  return (
    <section className="hero-section" id="home">
      <div className="animated-grid" aria-hidden="true" />
      <div className="glow glow1" aria-hidden="true" />
      <div className="glow glow2" aria-hidden="true" />

      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <div className="hero-content">
              <span className="hero-tag">
                <span className="hero-status-dot" />
                Available For Full-Time • Freelance • Remote
              </span>

              <div className="terminal">
                <div className="terminal-header">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                  <span className="terminal-title">shoaib@portfolio ~ main</span>
                </div>

                <div className="terminal-body">
                  <p className="terminal-line">$ npm run dev</p>
                  <p className="terminal-success">✔ Portfolio Started Successfully</p>
                  <p className="terminal-line">$ whoami</p>

                  <h1 className="hero-title">
                    Shoaib <span>Shah</span>
                  </h1>

                  <p className="terminal-line">$ profession</p>
                  <TypeAnimation
                    sequence={[
                      "Software Engineer",
                      1800,
                      "React Developer",
                      1800,
                      "Frontend Developer",
                      1800,
                      "MERN Stack Developer",
                      1800,
                    ]}
                    speed={45}
                    repeat={Infinity}
                    wrapper="h2"
                    className="hero-type"
                  />

                  <p className="terminal-line">$ status</p>
                  <p className="terminal-success">✔ Open To Work</p>

                  <p className="hero-desc">
                    I build modern, scalable and responsive web applications using
                    React, Node.js, Express, MongoDB and MySQL — with a focus on clean
                    UI, performance and practical user experiences.
                  </p>
                </div>
              </div>

              <div className="hero-btns">
                <a href="/resume.pdf" download className="btn hero-btn btn-blue">
                  <FaDownload /> Download Resume
                </a>
                <a href="#projects" className="btn hero-btn btn-outline">
                  <FaArrowRight /> Explore Projects
                </a>
                <a href="#contact" className="btn hero-btn btn-dark">
                  Let's Talk
                </a>
              </div>

              <div className="social-icons">
                <a href="https://github.com/shoaibshakeel00" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <FaGithub />
                </a>
                <a href="https://linkedin.com/in/shoaib-shah67" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href="https://wa.me/923150202844" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>

              <div className="hero-stats">
                <div className="stat-card"><h3>20+</h3><p>Projects</p></div>
                <div className="stat-card"><h3>4+</h3><p>Technologies</p></div>
                <div className="stat-card"><h3>4+</h3><p>Years Learning</p></div>
              </div>

              <div className="hero-tech">
                <div className="tech-item"><FaReact /><span>React</span></div>
                <div className="tech-item"><FaNodeJs /><span>Node.js</span></div>
                <div className="tech-item"><SiExpress /><span>Express</span></div>
                <div className="tech-item"><SiMongodb /><span>MongoDB</span></div>
                <div className="tech-item"><SiJavascript /><span>JavaScript</span></div>
                <div className="tech-item"><FaHtml5 /><span>HTML5</span></div>
                <div className="tech-item"><FaCss3Alt /><span>CSS3</span></div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-carousel" aria-label="Hero showcase">
              <div className="hero-carousel-glow" />

              {slides.map((item, index) => (
                <article
                  className={`hero-slide ${index === slide ? "active" : ""}`}
                  key={item.eyebrow}
                  aria-hidden={index !== slide}
                >
                  <img
                    src={item.image}
                    alt={index === 0 ? "Shoaib Shah profile" : item.title}
                    className={`hero-slide-image ${index === 0 ? "profile-slide" : ""}`}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <div className="hero-slide-shade" />
                  <div className="hero-slide-content">
                    <span>{item.eyebrow}</span>
                    <h2>{item.title}</h2>
                    <p>{item.text}</p>
                    <strong>{item.accent}</strong>
                  </div>
                </article>
              ))}

              <button className="carousel-arrow carousel-prev" onClick={prevSlide} aria-label="Previous slide">
                <FaChevronLeft />
              </button>
              <button className="carousel-arrow carousel-next" onClick={nextSlide} aria-label="Next slide">
                <FaChevronRight />
              </button>

              <div className="carousel-dots" role="tablist" aria-label="Hero slides">
                {slides.map((item, index) => (
                  <button
                    key={item.eyebrow}
                    className={index === slide ? "active" : ""}
                    onClick={() => setSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                    aria-selected={index === slide}
                  />
                ))}
              </div>

              <div className="carousel-badge">
                <span /> Auto showcase • {String(slide + 1).padStart(2, "0")}/03
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
