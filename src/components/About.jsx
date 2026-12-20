import "./About.css";
function About() {
  return (
    <section className="about" id="about">

      {/* Company Visual */}
      <div className="about-visual">

        <div className="about-orbit orbit-one"></div>
        <div className="about-orbit orbit-two"></div>

        <div className="about-center">
          <span>PASS</span>
          <strong>PRO</strong>
          <small>COMPUTERS</small>
        </div>

        <div className="about-caption">
          TECHNOLOGY • INNOVATION • GROWTH
        </div>

      </div>

      {/* Company Information */}
      <div className="about-content">

        <p className="section-label">
          WHO WE ARE / ABOUT PASSPro
        </p>

        <h2>
          Inspiring Technology.
          <br />
          <span>Empowering Businesses.</span>
        </h2>

        <p className="about-description">
          Established in 2023, PASSPro Computers delivers
          IT solutions designed to support businesses of
          all sizes.
        </p>

        <p className="about-description">
          Founded by an IT professional with over 16 years
          of industry experience, we focus on delivering
          innovative, secure and scalable technology
          solutions.
        </p>

        <p className="about-description">
          Our expertise includes SAP infrastructure,
          cloud solutions, server management, cybersecurity,
          networking and software development.
        </p>

        {/* Technology Partnerships */}
        <div className="about-partners">

          <p>OUR TECHNOLOGY PARTNERSHIPS</p>

          <div className="partner-tags">
            <span>SUSE</span>
            <span>AWS</span>
            <span>TSplus</span>
          </div>

        </div>

        {/* Company Features */}
        <div className="about-features">

          <div>
            <span>01</span>
            <p>Innovative IT Solutions</p>
          </div>

          <div>
            <span>02</span>
            <p>Secure & Scalable Infrastructure</p>
          </div>

          <div>
            <span>03</span>
            <p>Customer-first Approach</p>
          </div>

        </div>

        {/* Founder Information */}
        <div className="about-founder">

          <span>FOUNDER & CEO</span>

          <h3>ANBU MANI</h3>

          <a href="tel:+919042131514">
            +91 9042131514
          </a>

        </div>

        {/* Contact Buttons */}
        <div className="about-actions">

          <a href="#contact" className="about-button">
            Let's Connect ↗
          </a>



        </div>

      </div>

    </section>
  );
}

export default About;
