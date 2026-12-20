
import { Link } from "react-router-dom";
import "./Solutions.css";

const solutions = [
  {
    number: "01",
    title: "IT Infrastructure Solutions",
    description:
      "Build and manage reliable IT infrastructure with server management, networking and infrastructure support.",
    path: "/solutions/it-infrastructure",
    icon: "▦",
  },
  {
    number: "02",
    title: "Cloud Solutions",
    description:
      "Adopt cloud technology with infrastructure deployment, migration and cloud management services.",
    path: "/solutions/cloud",
    icon: "☁",
  },
  {
    number: "03",
    title: "SAP & HANA",
    description:
      "Support SAP environments and HANA database infrastructure for business-critical applications.",
    path: "/solutions/sap-hana",
    icon: "◈",
  },
  {
    number: "04",
    title: "Software Development",
    description:
      "Develop software applications tailored to your business processes and requirements.",
    path: "/solutions/software-development",
    icon: "</>",
  },
  {
    number: "05",
    title: "IT Products & Solutions",
    description:
      "Explore IT products and technology solutions to support your business requirements.",
    path: "/solutions/it-products",
    icon: "▣",
  },
  {
    number: "06",
    title: "Web Application Solutions",
    description:
      "Create responsive web applications that improve digital experiences and business operations.",
    path: "/solutions/web-applications",
    icon: "◎",
  },
  {
    number: "07",
    title: "Mobile Application Solutions",
    description:
      "Develop mobile applications designed around your business needs and user requirements.",
    path: "/solutions/mobile-applications",
    icon: "▯",
  },
  {
    number: "08",
    title: "POS Solutions",
    description:
      "Support billing, payment transactions and retail operations with point-of-sale solutions.",
    path: "/solutions/pos",
    icon: "▤",
  },
];

function Solutions() {
  return (
    <main className="solutions-page">

      {/* SOLUTIONS HERO */}
      <section className="solutions-hero">
        <p className="solutions-eyebrow">
          PASSPRO COMPUTERS / WHAT WE DO
        </p>

        <h1>
          Technology Solutions.
          <br />
          <span>Built Around Your Business.</span>
        </h1>

        <p className="solutions-intro">
          We provide IT infrastructure, cloud, SAP, software,
          web, mobile and POS solutions to help businesses
          build, manage and grow their technology environments.
        </p>
      </section>

      {/* SOLUTIONS GRID */}
      <section className="solutions-grid-section">

        <div className="solutions-section-heading">
          <div>
            <p className="solutions-eyebrow">
              OUR EXPERTISE
            </p>

            <h2>Explore Our Solutions</h2>
          </div>

          <p>
            Explore our eight technology solution areas.
            Select any solution to learn more about what
            PASSPro Computers provides.
          </p>
        </div>

        <div className="solutions-grid">

          {solutions.map((solution) => (
            <Link
              to={solution.path}
              className="solution-card"
              key={solution.number}
            >
              <div className="solution-card-top">
                <span className="solution-number">
                  / {solution.number}
                </span>

                <span className="solution-icon">
                  {solution.icon}
                </span>
              </div>

              <h3>{solution.title}</h3>

              <p>{solution.description}</p>

              <div className="solution-card-link">
                <span>Explore Solution</span>
                <span>↗</span>
              </div>
            </Link>
          ))}

        </div>
      </section>
    </main>
  );
}

export default Solutions;
