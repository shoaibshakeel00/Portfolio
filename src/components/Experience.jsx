import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

const experience = [
  {
    company: "Frontier Works Organization (FWO)",
    role: "Data Entry Operator",
    duration: "Oct 2025 - Nov 2025",
    location: "494 Engineer Group, Pakistan",
    points: [
      "Performed accurate data entry and maintained official records.",
      "Prepared, updated and organized documents and office data.",
      "Handled data-related administrative tasks and maintained confidentiality.",
      "Supported office staff with documentation and routine computer-based tasks.",
    ],
  },

  {
    company: "Y.R Textile",
    role: "Quality Checker",
    duration: "Nov 2022 - Oct 2025",
    location: "New Karachi Industrial Area, Karachi",
    points: [
      "Conducted in-line and final quality inspections.",
      "Maintained quality documentation and inspection reports.",
      "Identified defects and coordinated with production teams.",
      "Helped maintain product quality according to required standards.",
    ],
  },
  
  {
    company: "H.S Textile",
    role: "Quality Checker",
    duration: "Apr 2021 - Nov 2022",
    location: "New Karachi Industrial Area, Karachi",
    points: [
      "Inspected raw materials and finished textile products.",
      "Identified and reported quality defects.",
      "Maintained daily inspection records and reports.",
      "Worked with production teams to improve product quality.",
    ],
  },
  

  {
    company: "Diversus (Alfa Application)",
    role: "Brand Ambassador",
    duration: "Feb 2020 - Jul 2020",
    location: "Karachi, Pakistan",
    points: [
      "Promoted the Alfa Application to potential users.",
      "Assisted customers with application registration.",
      "Provided basic customer support and guidance.",
      "Communicated application features and benefits to users.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">

        {/* =========================
            SECTION HEADING
        ========================== */}

        <div className="text-center mb-5">

          <h2 className="section-title">
            Work Experience
          </h2>

          <p className="section-subtitle">
            My professional experience and responsibilities.
          </p>

        </div>

        {/* =========================
            EXPERIENCE GRID
        ========================== */}

        <div className="row g-4">

          {experience.map((item, index) => (

            <div
              className="col-lg-4 col-md-6"
              key={index}
            >

              <div className="work-experience-card">

                {/* Icon */}

                <div className="experience-icon">
                  <FaBriefcase />
                </div>

                {/* Role */}

                <h4 className="experience-role">
                  {item.role}
                </h4>

                {/* Company */}

                <h5 className="experience-company">
                  {item.company}
                </h5>

                {/* Date */}

                <div className="experience-meta">

                  <span>
                    <FaCalendarAlt />
                    {item.duration}
                  </span>

                </div>

                {/* Location */}

                <div className="experience-location">

                  <FaMapMarkerAlt />

                  <span>
                    {item.location}
                  </span>

                </div>

                {/* Responsibilities */}

                <ul className="experience-points">

                  {item.points.map((point, pointIndex) => (

                    <li key={pointIndex}>
                      {point}
                    </li>

                  ))}

                </ul>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;