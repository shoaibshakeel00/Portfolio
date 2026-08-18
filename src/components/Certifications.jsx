import { FaCertificate, FaArrowRight } from "react-icons/fa";


const certifications = [
  {
    title: "Advanced Diploma in Software Engineering (ADSE)",
    institute: "Aptech North Karachi Campus",
    year: "2026",
    description:
      "Comprehensive training in Web Development, Programming, Databases, Software Engineering and MERN Stack.",
  },
  {
    title: "Generative AI & Prompt Engineering",
    institute: "Aptech Learning Pakistan",
    year: "2025",
    description:
      "Learned Prompt Engineering, AI tools, ChatGPT, AI-assisted development and productivity techniques.",
  },
];

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <div className="container">

        <div className="text-center mb-5">
          <span className="section-badge">
            🏆 My Achievements
          </span>

          <h2 className="section-title">
            Certifications
          </h2>

          <p className="section-subtitle">
            Professional Certifications & Training
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {certifications.map((item, index) => (
            <div
              className="col-lg-6 col-md-10"
              key={index}
            >
              <div className="certificate-card">

                <div className="certificate-top">
                  <div className="certificate-icon">
                    <FaCertificate />
                  </div>

                  <span className="certificate-year">
                    {item.year}
                  </span>
                </div>

                <div className="certificate-content">
                  <h3>{item.title}</h3>

                  <h5>{item.institute}</h5>

                  <p>{item.description}</p>
                </div>

                <div className="certificate-footer">
                  <span>
                    ✓ Successfully Completed
                  </span>

                  <FaArrowRight />
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;