import { useRef } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaUser,
  FaRegCommentDots,
} from "react-icons/fa";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_a89s2yw",
        "template_h1gebco",
        form.current,
        "WYDLtEW3sFUPX04XR"
      )
      .then(() => {
        alert("✅ Message Sent Successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.log("EmailJS Error:", error);

        alert(
          `❌ Message could not be sent.\nStatus: ${
            error?.status || "Unknown"
          }\n${error?.text || "Please try again."}`
        );
      });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-bg-glow contact-glow-1"></div>
      <div className="contact-bg-glow contact-glow-2"></div>

      <div className="container">

        {/* =========================
            SECTION HEADER
        ========================== */}

        <div className="contact-header text-center">

          <span className="contact-badge">
            <FaEnvelope />
            Get In Touch
          </span>

          <h2 className="contact-title">
            Let's Work <span>Together</span>
          </h2>

          <p className="contact-subtitle">
            Have a project in mind or looking for a developer?
            Send me a message and let's build something amazing.
          </p>

        </div>

        {/* =========================
            CONTACT AREA
        ========================== */}

        <div className="row g-4 align-items-stretch">

          {/* =========================
              LEFT SIDE
          ========================== */}

          <div className="col-lg-5">

            <div className="contact-info-card">

              <div className="contact-card-heading">

                <div className="contact-icon-main">
                  <FaRegCommentDots />
                </div>

                <div>
                  <h3>Contact Information</h3>

                  <p>
                    Feel free to reach out through any of
                    the following channels.
                  </p>
                </div>

              </div>

              {/* Email */}

              <a
                href="mailto:shoaibshakeel293@gmail.com"
                className="contact-info-item"
              >

                <div className="contact-info-icon">
                  <FaEnvelope />
                </div>

                <div>
                  <span>Email</span>
                  <strong>
                    shoaibshakeel293@gmail.com
                  </strong>
                </div>

              </a>

              {/* Phone */}

              <a
                href="tel:+923153400086"
                className="contact-info-item"
              >

                <div className="contact-info-icon">
                  <FaPhoneAlt />
                </div>

                <div>
                  <span>Phone</span>
                  <strong>
                    +92 315 3400086
                  </strong>
                </div>

              </a>

              {/* Location */}

              <div className="contact-info-item">

                <div className="contact-info-icon">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <span>Location</span>
                  <strong>
                    Karachi, Pakistan
                  </strong>
                </div>

              </div>

              {/* WhatsApp */}

              <div className="whatsapp-box">

                <div className="whatsapp-icon">
                  <FaWhatsapp />
                </div>

                <div className="whatsapp-content">

                  <h4>Prefer WhatsApp?</h4>

                  <p>
                    Chat with me directly for quick
                    communication.
                  </p>

                  <a
                    href="https://wa.me/923153400086"
                    target="_blank"
                    rel="noreferrer"
                    className="whatsapp-btn"
                  >
                    <FaWhatsapp />
                    Chat on WhatsApp
                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* =========================
              RIGHT SIDE FORM
          ========================== */}

          <div className="col-lg-7">

            <div className="contact-form-card">

              <div className="form-header">

                <span>Send a Message</span>

                <div className="form-status">
                  <span></span>
                  Available
                </div>

              </div>

              <form
                ref={form}
                onSubmit={sendEmail}
              >

                {/* Name + Email */}

                <div className="row">

                  <div className="col-md-6">

                    <div className="form-group">

                      <label htmlFor="user_name">
                        Your Name
                      </label>

                      <div className="input-wrapper">

                        <FaUser />

                        <input
                          id="user_name"
                          type="text"
                          name="user_name"
                          placeholder="Enter your name"
                          required
                        />

                      </div>

                    </div>

                  </div>

                  <div className="col-md-6">

                    <div className="form-group">

                      <label htmlFor="user_email">
                        Your Email
                      </label>

                      <div className="input-wrapper">

                        <FaEnvelope />

                        <input
                          id="user_email"
                          type="email"
                          name="user_email"
                          placeholder="Enter your email"
                          required
                        />

                      </div>

                    </div>

                  </div>

                </div>

                {/* Subject */}

                <div className="form-group">

                  <label htmlFor="subject">
                    Subject
                  </label>

                  <div className="input-wrapper">

                    <FaRegCommentDots />

                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      placeholder="What would you like to discuss?"
                      required
                    />

                  </div>

                </div>

                {/* Message */}

                <div className="form-group">

                  <label htmlFor="message">
                    Message
                  </label>

                  <div className="textarea-wrapper">

                    <FaPaperPlane />

                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      placeholder="Write your message here..."
                      required
                    ></textarea>

                  </div>

                </div>

                {/* Submit */}

                <button
                  type="submit"
                  className="contact-submit-btn"
                >

                  <span>
                    Send Message
                  </span>

                  <FaPaperPlane />

                </button>

              </form>

            </div>

          </div>

        </div>

        {/* Bottom availability */}

        <div className="contact-bottom">

          <span>
            <i></i>
            Currently Available for Freelance & Full-Time Opportunities
          </span>

        </div>

      </div>
    </section>
  );
}

export default Contact;