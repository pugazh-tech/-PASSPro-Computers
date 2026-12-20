
import "./ContactPage.css";

function ContactPage() {
  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-page-hero">
        <div className="contact-page-hero-content">

          <span className="contact-page-label">
            CONTACT PASSPro
          </span>

          <h1>
            Let's Connect.
            <br />
            <span>We're Here to Help.</span>
          </h1>

          <p>
            Have a question about our technology solutions?
            Connect with our team. We would be happy to hear from you.
          </p>

        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-page-section">

        <div className="contact-page-heading">
          <span>01 / GET IN TOUCH</span>

          <h2>
            We'd Love to
            <br />
            <span>Hear From You.</span>
          </h2>
        </div>

        <div className="contact-page-grid">

          {/* PHONE */}
          <article className="contact-page-card">
            <span className="contact-card-number">01</span>

            <div className="contact-card-icon">☎</div>

            <span className="contact-card-label">
              CALL OUR TEAM
            </span>

            <h3>Phone Number</h3>

            <a href="tel:+919042131514">
              +91 9042131514
            </a>

          </article>

          {/* EMAIL */}
          <article className="contact-page-card">
            <span className="contact-card-number">02</span>

            <div className="contact-card-icon">✉</div>

            <span className="contact-card-label">
              WRITE TO US
            </span>

            <h3>Email Address</h3>

            <a href="mailto:info@passprocomputers.com">
              info@passprocomputers.com
            </a>

          </article>

        </div>

        {/* OFFICE LOCATIONS */}
        <div className="contact-offices-heading">
          <span>02 / OUR LOCATIONS</span>
          <h2>Visit Our Offices.</h2>
        </div>

        <div className="contact-office-grid">

          {/* REGISTERED OFFICE */}
          <article className="contact-office-card">

            <div className="contact-office-top">
              <span>LOCATION 01</span>
              <span className="contact-office-symbol">⌖</span>
            </div>

            <h3>Registered Office</h3>

            <p>
              No. 62/1, Raja Srinivasa Nagar,
              Thiruvanmiyur,
              Chennai – 600 041,
              Tamil Nadu, India.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=No.+62%2F1+Raja+Srinivasa+Nagar+Thiruvanmiyur+Chennai+600041"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps ↗
            </a>

          </article>

          {/* CORPORATE OFFICE */}
          <article className="contact-office-card">

            <div className="contact-office-top">
              <span>LOCATION 02</span>
              <span className="contact-office-symbol">⌖</span>
            </div>

            <h3>Corporate Office</h3>

            <p>
              No. 624, Anna Salai, 3rd Floor,
              Khivraj Building,
              Near Gemini Flyover,
              Chennai – 600 006,
              Tamil Nadu, India.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=No.+624+Anna+Salai+Khivraj+Building+Chennai+600006"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps ↗
            </a>

          </article>

        </div>

        {/* ENQUIRY CTA */}
        <div className="contact-enquiry-cta">

          <div>
            <span>HAVE A PROJECT IN MIND?</span>

            <h2>
              Let's Discuss Your Requirements.
            </h2>

            <p>
              Tell us what your business needs.
              Our team is ready to help.
            </p>
          </div>

          <a href="/enquiry">
            Send an Enquiry <span>↗</span>
          </a>

        </div>

      </section>

    </main>
  );
}

export default ContactPage;
