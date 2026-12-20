
import "./Footer.css";
import passproLogo from "../assets/image.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">
          <img
            src={passproLogo}
            alt="PASSPro Computers Logo"
            className="footer-logo"
          />

          <p>
            PASSPro Computers delivers innovative IT solutions,
            technology services and digital transformation support
            to help businesses grow.
          </p>

          <a href="mailto:info@passprocomputers.com" className="footer-email">
            info@passprocomputers.com
          </a>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/#about">About Us</a>
          <a href="/solutions">Solutions</a>
          <a href="/#projects">Projects</a>
          <a href="/contact">Contact</a>
        </div>

        {/* SOLUTIONS */}
        <div className="footer-links">
          <h3>Our Solutions</h3>
          <a href="/solutions/it-infrastructure">IT Infrastructure</a>
          <a href="/solutions/cloud">Cloud Solutions</a>
          <a href="/solutions/sap-hana">SAP B1 & HANA</a>
          <a href="/solutions/software-development">Software Development</a>
          <a href="/solutions/it-products">IT Products & Solutions</a>
          <a href="/solutions/web-applications">Web Applications</a>
          <a href="/solutions/mobile-applications">Mobile Applications</a>
          <a href="/solutions/pos">POS Solutions</a>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <strong>Phone:</strong>
            <a href="tel:+919042131514"> +91 9042131514</a>
          </p>

          <p>
            <strong>Email:</strong>
            <a href="mailto:info@passprocomputers.com">
              {" "}info@passprocomputers.com
            </a>
          </p>

          <a href="/enquiry" className="footer-enquiry">
            Send an Enquiry <span>→</span>
          </a>
        </div>
      </div>

      {/* OFFICE LOCATIONS */}
      <div className="footer-offices">
        <div>
          <h3>Registered Office</h3>
          <p>
            No. 62/1 Raja Srinivasa Nagar,
            Thiruvanmiyur, Chennai 600 041, India.
          </p>
        </div>

        <div>
          <h3>Corporate Office</h3>
          <p>
            No. 624, Anna Salai, 3rd Floor,
            Khivraj Building, Near Gemini Flyover,
            Chennai 600 006, India.
          </p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} PASSPro Computers.
          All Rights Reserved.
        </p>
        <p>Innovating Technology. Empowering Businesses.</p>
      </div>
    </footer>
  );
};

export default Footer;
