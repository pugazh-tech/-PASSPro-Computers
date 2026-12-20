
import "./Services.css";

const services = [
  {
    number: "01",
    category: "IT INFRASTRUCTURE",
    title: "IT Infrastructure Solutions",
    description:
      "Technology infrastructure solutions covering computer systems, IT environments and essential business technology.",
    tags: ["IT Infrastructure", "Systems", "IT Support"],
    symbol: "▣",
    color: "blue"
  },
  {
    number: "02",
    category: "CLOUD TECHNOLOGY",
    title: "Cloud Solutions",
    description:
      "Cloud technology solutions designed to support digital operations, cloud adoption and scalable environments.",
    tags: ["Cloud Computing", "Cloud Services", "Storage"],
    symbol: "☁",
    color: "cyan"
  },
  {
    number: "03",
    category: "ENTERPRISE TECHNOLOGY",
    title: "SAP & HANA",
    description:
      "Enterprise technology solutions focused on SAP platforms, HANA databases and business data environments.",
    tags: ["SAP", "SAP HANA", "Enterprise"],
    symbol: "◈",
    color: "orange"
  },
  {
    number: "04",
    category: "SOFTWARE ENGINEERING",
    title: "Software Development",
    description:
      "Software development solutions focused on building applications to address practical business requirements.",
    tags: ["Custom Software", "Applications", "Development"],
    symbol: "</>",
    color: "purple"
  },
  {
    number: "05",
    category: "COMPUTER TECHNOLOGY",
    title: "IT Products & Solutions",
    description:
      "Computer products and technology solutions for everyday business and professional computing needs.",
    tags: ["IT Products", "Computer Systems", "Technology"],
    symbol: "⌘",
    color: "blue"
  },
  {
    number: "06",
    category: "WEB TECHNOLOGY",
    title: "Web Application Solutions",
    description:
      "Modern web application solutions designed to deliver accessible and responsive digital experiences.",
    tags: ["Web Applications", "Frontend", "Backend"],
    symbol: "🌐",
    color: "cyan"
  },
  {
    number: "07",
    category: "MOBILE TECHNOLOGY",
    title: "Mobile Application Solutions",
    description:
      "Mobile application solutions for smartphones and other mobile devices, designed around user needs.",
    tags: ["Android", "Mobile Apps", "UI & UX"],
    symbol: "▯",
    color: "purple"
  },
  {
    number: "08",
    category: "BUSINESS TECHNOLOGY",
    title: "POS Solutions",
    description:
      "Point of Sale technology solutions to support billing, transactions and retail business operations.",
    tags: ["Point of Sale", "Billing", "Retail"],
    symbol: "▤",
    color: "orange"
  }
];

function Services() {
  return (
    <section className="services" id="services">

      <div className="services-container">

        {/* Section Heading */}
        <div className="services-heading">

          <div className="section-label">
            <span className="label-line"></span>
            WHAT WE OFFER
            <span className="label-line"></span>
          </div>

          <h2>
            Technology
            <br />
            <span>Solutions for Tomorrow.</span>
          </h2>

          <p>
            From IT infrastructure and cloud technology
            to enterprise software and mobile applications,
            explore the solutions offered by PASSPro Computers.
          </p>

        </div>

        {/* Eight Solution Cards */}
        <div className="services-grid">

          {services.map((service) => (

            <article
              className={`service-card ${service.color}`}
              key={service.number}
            >

              <div className="service-card-top">

                <span className="service-number">
                  / {service.number}
                </span>

                <span className="service-symbol">
                  {service.symbol}
                </span>

              </div>

              <div className="service-card-content">

                <span className="service-category">
                  {service.category}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

              </div>

              <div className="service-tags">

                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}

              </div>

              <a
                href="#contact"
                className="service-link"
                aria-label={`Enquire about ${service.title}`}
              >
                Explore solution
                <span>↗</span>
              </a>

            </article>

          ))}

        </div>

        {/* Bottom Statement */}
        <div className="services-bottom">

          <span>ONE TECHNOLOGY PARTNER</span>

          <div className="services-bottom-line"></div>

          <span>EIGHT SOLUTION AREAS</span>

        </div>

      </div>

    </section>
  );
}

export default Services;
