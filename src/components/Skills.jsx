import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaPhp,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiExpress,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

function SkillCard({ title, skills }) {
  return (
    <div className="col-lg-6 mb-4">
      <div className="skill-card">

        <div className="skill-card-header">
          <h3>{title}</h3>
          <span className="skill-count">
            {skills.length} Skills
          </span>
        </div>

        <div className="skill-list">

          {skills.map((skill, index) => (
            <div
              className="skill-item"
              key={`${skill.name}-${index}`}
            >

              <div className="skill-info">

                <div className="skill-name">

                  <span
                    className="skill-icon"
                    aria-hidden="true"
                  >
                    {skill.icon}
                  </span>

                  <span>{skill.name}</span>

                </div>

                <span className="skill-percentage">
                  {skill.level}
                </span>

              </div>

              <div className="skill-progress">

                <div
                  className="skill-progress-bar"
                  style={{
                    "--skill-width": skill.level,
                    animationDelay: `${index * 0.12}s`,
                  }}
                />

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

function Skills() {

  const frontend = [
    {
      icon: <FaHtml5 />,
      name: "HTML5",
      level: "95%",
    },
    {
      icon: <FaCss3Alt />,
      name: "CSS3",
      level: "90%",
    },
    {
      icon: <FaJs />,
      name: "JavaScript",
      level: "85%",
    },
    {
      icon: <FaReact />,
      name: "React.js",
      level: "85%",
    },
    {
      icon: <FaBootstrap />,
      name: "Bootstrap",
      level: "90%",
    },
  ];

  const backend = [
    {
      icon: <FaPhp />,
      name: "PHP",
      level: "80%",
    },
    {
      icon: <FaNodeJs />,
      name: "Node.js",
      level: "75%",
    },
    {
      icon: <SiExpress />,
      name: "Express.js",
      level: "75%",
    },
  ];

  const database = [
    {
      icon: <SiMysql />,
      name: "MySQL",
      level: "85%",
    },
    {
      icon: <SiMongodb />,
      name: "MongoDB",
      level: "75%",
    },
  ];

  const tools = [
    {
      icon: <FaGitAlt />,
      name: "Git",
      level: "85%",
    },
    {
      icon: <FaGithub />,
      name: "GitHub",
      level: "90%",
    },
  ];

  return (
    <section className="skills-section" id="skills">

      {/* Background Effects */}

      <div className="skills-glow skills-glow-1"></div>
      <div className="skills-glow skills-glow-2"></div>

      <div className="container">

        {/* Section Header */}

        <div className="skills-header text-center">

          <span className="skills-badge">
            TECHNICAL EXPERTISE
          </span>

          <h2 className="skills-title">
            My <span>Technical Skills</span>
          </h2>

          <p className="skills-subtitle">
            Technologies and tools I use to build modern,
            responsive and scalable web applications.
          </p>

        </div>

        {/* Skills */}

        <div className="row">

          <SkillCard
            title="Frontend Development"
            skills={frontend}
          />

          <SkillCard
            title="Backend Development"
            skills={backend}
          />

          <SkillCard
            title="Database"
            skills={database}
          />

          <SkillCard
            title="Development Tools"
            skills={tools}
          />

        </div>

        {/* Bottom Tech Strip */}

        <div className="skills-footer">

          <div className="skills-footer-line"></div>

          <p>
            Always learning • Always building • Always improving
          </p>

          <div className="skills-footer-line"></div>

        </div>

      </div>

    </section>
  );
}

export default Skills;