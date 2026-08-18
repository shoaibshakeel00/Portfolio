import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";

import eventsphere from "../assets/Projects/eventsphere.webp";
import astronomy from "../assets/Projects/astronomy.svg";
import currensee from "../assets/Projects/currensee.svg";
import shoppingCart from "../assets/Projects/shopping-cart.webp";

const projects = [
  {
    title: "MERN EventSphere Management System",
    description: "A complete MERN event platform with authentication, event booking, events, blogs, services and an admin dashboard.",
    image: eventsphere,
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/shoaibshakeel00/eventsphere-management-system",
    demo: "https://eventsphere-management-system.vercel.app/",
  },
  {
    title: "Online Shopping Cart",
    description: "Responsive e-commerce website with products, cart, checkout, login and admin management features.",
    image: shoppingCart,
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/shoaibshakeel00/online-shopping-cart",
    demo: "https://shoaibshopping.wuaze.com/",
  },
  {
    title: "Astronomy Website",
    description: "Responsive educational experience exploring planets, galaxies and the universe through a clean visual interface.",
    image: astronomy,
    technologies: ["HTML", "CSS", "Bootstrap"],
    github: "https://github.com/shoaibshakeel00/astronomy-website",
    demo: "https://shoaibshakeel00.github.io/astronomy-website/",
  },
  {
    title: "Currency Converter",
    description: "Responsive currency converter for quick currency calculations with live exchange-rate API integration.",
    image: currensee,
    technologies: ["HTML", "CSS", "JavaScript", "API"],
    github: "https://github.com/shoaibshakeel00/currency-converter",
    demo: "https://shoaibshakeel00.github.io/currency-converter/",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="projects-header text-center">
          <span className="projects-badge"><FaArrowRight /> Featured Work</span>
          <h2 className="section-title">My <span>Projects</span></h2>
          <p className="section-subtitle">
            Selected projects built with modern frontend, React, API and full-stack technologies.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={project.title}>
              <article className="project-item-card">
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" loading="lazy" decoding="async" />
                  <div className="project-image-overlay"><span>View Project</span></div>
                  <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="tech-stack">
                    {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>

                  <div className="project-buttons">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-btn github-btn">
                      <FaGithub /><span>GitHub</span>
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-btn demo-btn">
                      <span>Live Demo</span><FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
