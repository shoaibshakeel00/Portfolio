import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaStar,
  FaPaperPlane,
  FaCheckCircle,
  FaTimes,
  FaHeart,
} from "react-icons/fa";

function Feedback() {
  const form = useRef();

  const [showSuccess, setShowSuccess] = useState(false);
  const [sending, setSending] = useState(false);

  const sendFeedback = (e) => {
    e.preventDefault();

    setSending(true);

    emailjs
      .sendForm(
        "service_a89s2yw",
        "template_h1gebco",
        form.current,
        "WYDLtEW3sFUPX04XR"
      )
      .then(() => {
        e.target.reset();

        setSending(false);
        setShowSuccess(true);
      })
      .catch((error) => {
        console.log("Feedback Error:", error);

        setSending(false);

        alert(
          "❌ Failed to send feedback. Please try again."
        );
      });
  };

  return (
    <section className="feedback-section" id="feedback">
      <div className="container">

        {/* ================= HEADER ================= */}

        <div className="feedback-header text-center">

          <span className="feedback-badge">
            <FaHeart /> Your Feedback Matters
          </span>

          <h2 className="feedback-title">
            Share Your <span>Feedback</span>
          </h2>

          <p className="feedback-subtitle">
            Your feedback helps me improve my work and create
            better experiences.
          </p>

        </div>

        {/* ================= FORM CARD ================= */}

        <div className="row justify-content-center">

          <div className="col-lg-8 col-md-10">

            <div className="feedback-card">

              <div className="feedback-card-icon">
                <FaEnvelope />
              </div>

              <h3>
                How was your experience?
              </h3>

              <p className="feedback-description">
                I'd love to hear your thoughts. Please take a
                moment to share your feedback.
              </p>

              <form
                ref={form}
                onSubmit={sendFeedback}
              >

                {/* Name */}

                <div className="feedback-input-group">

                  <label>
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="user_name"
                    className="feedback-input"
                    placeholder="Enter your name"
                    required
                  />

                </div>

                {/* Email */}

                <div className="feedback-input-group">

                  <label>
                    Your Email
                  </label>

                  <input
                    type="email"
                    name="user_email"
                    className="feedback-input"
                    placeholder="Enter your email"
                    required
                  />

                </div>

                {/* Rating */}

                <div className="feedback-input-group">

                  <label>
                    Your Rating
                  </label>

                  <div className="rating-wrapper">

                    <FaStar className="rating-star" />

                    <select
                      name="rating"
                      className="feedback-input rating-select"
                      required
                      defaultValue=""
                    >

                      <option
                        value=""
                        disabled
                      >
                        Select your rating
                      </option>

                      <option value="5 Stars">
                        ⭐⭐⭐⭐⭐ — Excellent
                      </option>

                      <option value="4 Stars">
                        ⭐⭐⭐⭐ — Very Good
                      </option>

                      <option value="3 Stars">
                        ⭐⭐⭐ — Good
                      </option>

                      <option value="2 Stars">
                        ⭐⭐ — Needs Improvement
                      </option>

                      <option value="1 Star">
                        ⭐ — Poor
                      </option>

                    </select>

                  </div>

                </div>

                {/* Message */}

                <div className="feedback-input-group">

                  <label>
                    Your Feedback
                  </label>

                  <textarea
                    name="message"
                    className="feedback-input feedback-textarea"
                    rows="5"
                    placeholder="Write your feedback here..."
                    required
                  ></textarea>

                </div>

                {/* Submit */}

                <button
                  type="submit"
                  className="feedback-submit"
                  disabled={sending}
                >

                  {sending ? (
                    <>
                      <span className="feedback-spinner"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      Submit Feedback
                    </>
                  )}

                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          SUCCESS MODAL
      ================================================= */}

      {showSuccess && (

        <div className="feedback-success-overlay">

          <div className="feedback-success-modal">

            <button
              className="feedback-close"
              onClick={() => setShowSuccess(false)}
              aria-label="Close"
            >
              <FaTimes />
            </button>

            <div className="success-envelope">

              <FaEnvelope />

              <span className="success-check">
                <FaCheckCircle />
              </span>

            </div>

            <h2>
              Thank You! ❤️
            </h2>

            <p>
              Your feedback has been sent successfully.
            </p>

            <p className="success-small">
              I really appreciate you taking the time
              to share your thoughts.
            </p>

            <button
              className="success-close-btn"
              onClick={() => setShowSuccess(false)}
            >
              <FaCheckCircle />
              Done
            </button>

          </div>

        </div>

      )}

    </section>
  );
}

export default Feedback;