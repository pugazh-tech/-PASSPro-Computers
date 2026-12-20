
import { useState } from "react";
import { submitEnquiry } from "../services/api";
import "./Contact.css";

function Contact() {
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

  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  // Submit enquiry to backend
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
        message: error.message || "Unable to submit your enquiry. Please try again."
      });

    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="contact" id="contact">

      {/* CONTACT HEADING */}
      <div className="contact-heading">
        <p className="section-label">GET IN TOUCH</p>

        <h2>
          Let's Build
          <br />
          <span>Something Together.</span>
        </h2>

        <p>
          At PASSPro Computers, we deliver end-to-end
          IT infrastructure solutions designed to keep
          your business running seamlessly.
        </p>
      </div>

      <div className="contact-container">

        {/* LEFT SIDE - COMPANY INFORMATION */}
        <div className="contact-info">

          <h3>Let's start a conversation.</h3>

          <p>
            Have a project, question or business enquiry?
            Contact our team or share your requirements
            using the enquiry form.
          </p>

          {/* PHONE */}
          <div className="contact-detail">
            <span className="contact-detail-number">01</span>

            <div>
              <h4>Phone Number</h4>
              <a href="tel:+919042131514">
                +91 9042131514
              </a>
            </div>
          </div>

          {/* EMAIL */}
          <div className="contact-detail">
            <span className="contact-detail-number">02</span>

            <div>
              <h4>Email Address</h4>
              <a href="mailto:info@passprocomputers.com">
                info@passprocomputers.com
              </a>
            </div>
          </div>

          {/* REGISTERED OFFICE */}
          <div className="contact-address">
            <span>03 / REGISTERED OFFICE</span>
            <h4>Registered Office</h4>

            <p>
              No. 62/1, Raja Srinivasa Nagar,
              Thiruvanmiyur,
              Chennai – 600 041.
            </p>
          </div>

          {/* CORPORATE OFFICE */}
          <div className="contact-address">
            <span>04 / CORPORATE OFFICE</span>
            <h4>Corporate Office</h4>

            <p>
              No. 624, Anna Salai, 3rd Floor,
              Khivraj Building,
              Near Gemini Flyover,
              Chennai – 600 006.
            </p>
          </div>

        </div>

        {/* RIGHT SIDE - ENQUIRY FORM */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="contact-form-heading">
            <span>LET'S CONNECT</span>
            <h3>Send Us An Enquiry</h3>

            <p>
              Fill in your details and tell us how we can help.
            </p>
          </div>

          {/* NAME AND EMAIL */}
          <div className="form-row">

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>

              <input
                id="contact-name"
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

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>

              <input
                id="contact-email"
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

          {/* PHONE AND SERVICE */}
          <div className="form-row">

            <div className="form-group">
              <label htmlFor="contact-phone">Phone Number</label>

              <input
                id="contact-phone"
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

            <div className="form-group">
              <label htmlFor="contact-service">
                Interested Service
              </label>

              <select
                id="contact-service"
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

          {/* MESSAGE */}
          <div className="form-group">
            <label htmlFor="contact-message">Your Message</label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell us about your requirements..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              minLength={5}
              required
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="contact-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Send Enquiry"}

            {!isSubmitting && <span> ↗</span>}
          </button>

          {/* SUCCESS OR ERROR MESSAGE */}
          {status.message && (
            <p
              className={`contact-form-status ${status.type}`}
              role="status"
            >
              {status.message}
            </p>
          )}

          <p className="contact-form-note">
            Your enquiry will be submitted to PASSPro Computers.
          </p>

        </form>

      </div>
    </section>
  );
}

export default Contact;
