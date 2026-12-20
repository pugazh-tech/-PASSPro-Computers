
import { useState } from "react";
import { submitEnquiry } from "../services/api";
import "./Enquiry.css";

function Enquiry() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const result = await submitEnquiry(formData);

      setStatus({
        type: "success",
        message: result.message
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: ""
      });

    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Unable to submit your enquiry. Please try again."
      });

    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="enquiry-page">

      <section className="enquiry-hero">
        <div className="enquiry-hero-content">

          <span className="enquiry-label">
            LET'S WORK TOGETHER
          </span>

          <h1>
            Tell Us About
            <br />
            <span>Your Project.</span>
          </h1>

          <p>
            Have a business requirement or a new technology idea?
            Share your requirements with PASSPro Computers.
            Our team is ready to help you find the right solution.
          </p>

        </div>
      </section>

      <section className="enquiry-section">

        <div className="enquiry-container">

          <div className="enquiry-intro">

            <span>01 / YOUR REQUIREMENTS</span>

            <h2>
              Let's Start a
              <br />
              <span>Conversation.</span>
            </h2>

            <p>
              Complete the form with your details and requirements.
              We will receive your enquiry through our secure
              submission system.
            </p>

            <div className="enquiry-side-note">
              <span>PASSPro Computers</span>
              <p>
                Technology solutions built around your business.
              </p>
            </div>

          </div>

          <form
            className="enquiry-form"
            onSubmit={handleSubmit}
          >

            <div className="enquiry-form-heading">
              <span>PROJECT ENQUIRY</span>
              <h3>Send Us An Enquiry</h3>
              <p>
                Please provide the following information.
              </p>
            </div>

            <div className="enquiry-form-row">

              <div className="enquiry-form-group">
                <label htmlFor="enquiry-name">
                  Your Name
                </label>

                <input
                  id="enquiry-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>

              <div className="enquiry-form-group">
                <label htmlFor="enquiry-email">
                  Email Address
                </label>

                <input
                  id="enquiry-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={255}
                  required
                />
              </div>

            </div>

            <div className="enquiry-form-row">

              <div className="enquiry-form-group">
                <label htmlFor="enquiry-phone">
                  Phone Number
                </label>

                <input
                  id="enquiry-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={20}
                  required
                />
              </div>

              <div className="enquiry-form-group">
                <label htmlFor="enquiry-service">
                  Interested Service
                </label>

                <select
                  id="enquiry-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="IT Infrastructure Solutions">
                    IT Infrastructure Solutions
                  </option>
                  <option value="Cloud Solutions">
                    Cloud Solutions
                  </option>
                  <option value="SAP & HANA">
                    SAP & HANA
                  </option>
                  <option value="Software Development">
                    Software Development
                  </option>
                  <option value="IT Products & Solutions">
                    IT Products & Solutions
                  </option>
                  <option value="Web Application Solutions">
                    Web Application Solutions
                  </option>
                  <option value="Mobile Application Solutions">
                    Mobile Application Solutions
                  </option>
                  <option value="POS Solutions">
                    POS Solutions
                  </option>
                </select>
              </div>

            </div>

            <div className="enquiry-form-group">
              <label htmlFor="enquiry-message">
                Your Message
              </label>

              <textarea
                id="enquiry-message"
                name="message"
                placeholder="Tell us about your project or requirements..."
                rows="6"
                value={formData.message}
                onChange={handleChange}
                minLength={5}
                required
              />
            </div>

            <button
              type="submit"
              className="enquiry-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Enquiry"}

              {!isSubmitting && <span> ↗</span>}
            </button>

            {status.message && (
              <p
                className={`enquiry-status ${status.type}`}
                role="status"
              >
                {status.message}
              </p>
            )}

            <p className="enquiry-form-note">
              Your enquiry will be submitted to PASSPro Computers.
            </p>

          </form>

        </div>

      </section>

    </main>
  );
}

export default Enquiry;
