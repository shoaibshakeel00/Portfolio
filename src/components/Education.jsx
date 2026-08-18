import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    degree: "Advanced Diploma in Software Engineering (ADSE)",
    institute: "Aptech North Karachi Campus",
    year: "2026",
    description:
      "Advanced Diploma in Software Engineering with a focus on Web Development, MERN Stack, Databases and Software Engineering.",
  },
  {
    degree: "Associate Degree in Science (ADS)",
    institute: "Shaheed Benazir Bhutto University",
    year: "2025",
    description:
      "Associate Degree in Science with a strong academic foundation in Physics, Chemistry and Mathematics.",
  },
  {
    degree: "Intermediate",
    institute: "Govt. Boys Higher Secondary School Khadro",
    year: "2020",
    description:
      "Completed Intermediate in Pre-Engineering with a strong foundation in Mathematics, Physics and Chemistry.",
  },
  {
    degree: "Matriculation",
    institute: "New City Academy School, Karachi",
    year: "2018",
    description:
      "Completed Secondary School Education with a foundation in science and computer studies.",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">

      {/* Background Effects */}
      <div className="education-glow education-glow-1"></div>
      <div className="education-glow education-glow-2"></div>

      <div className="container">

        {/* Header */}
        <div className="education-header text-center">

          <span className="education-badge">
            ACADEMIC BACKGROUND
          </span>

          <h2 className="education-title">
            My <span>Education</span>
          </h2>

          <p className="education-subtitle">
            My academic journey and educational achievements.
          </p>

        </div>

        {/* Timeline */}
        <div className="education-timeline">

          {education.map((item, index) => (
            <div
              className={`education-item ${
                index % 2 === 0 ? "education-left" : "education-right"
              }`}
              key={`${item.degree}-${index}`}
            >

              {/* Timeline Dot */}
              <div className="education-dot">
                <FaGraduationCap />
              </div>

              {/* Card */}
              <div className="education-card">

                <div className="education-card-top">

                  <span className="education-year">
                    {item.year}
                  </span>

                  <span className="education-number">
                    0{index + 1}
                  </span>

                </div>

                <h3>{item.degree}</h3>

                <h4>{item.institute}</h4>

                <p>{item.description}</p>

                <div className="education-line"></div>

                <span className="education-status">
                  ✓ Completed
                </span>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;