
import { Link, useParams } from "react-router-dom";
import "./SolutionDetails.css";

// ==========================================
// 1. COMMON FEATURES
// ==========================================

const commonFeatures = [
  "Flexible IT Services",
  "Best IT Solution with Our Team",
  "Innovative & Trusted Digital Solutions",
  "16+ Years Skilled Experience",
];

// ==========================================
// 2. ALL SOLUTION DETAILS
// ==========================================

const solutionsData = {
  "it-infrastructure": {
    number: "01",
    title: "IT Infrastructure Solutions",
    subtitle: "Build a Strong and Reliable IT Foundation",
    description:
      "We provide customized IT consulting and infrastructure solutions to help businesses streamline operations, enhance cybersecurity, and future-proof their technology.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Choose Our IT Infrastructure Solutions?",
    why: [
      "Expertise – Skilled professionals with extensive IT experience.",
      "Tailored Approach – Solutions designed around your business needs.",
      "Proven Track Record – Focused on reliable IT infrastructure.",
      "End-to-End Support – Assistance throughout your IT journey.",
    ],
    sections: [
      {
        title: "IT Consulting Services",
        items: [
          "IT Strategy & Planning",
          "Cybersecurity Consulting",
          "Cloud Solutions",
          "Software Implementation",
          "IT Audits & Assessments",
        ],
      },
      {
        title: "IT Infrastructure Services",
        items: [
          "Network Design & Management",
          "Data Center Solutions",
          "Server Management",
          "Disaster Recovery & Backup",
          "Hardware & Software Procurement",
        ],
      },
    ],
    benefits: [
      "Cost Savings",
      "Enhanced Security",
      "Improved Efficiency",
      "Scalability",
      "24/7 Support",
    ],
    caseStudies: [
      "Client A reduced downtime by 40%.",
      "Client B achieved 30% cost savings through cloud migration and optimization.",
      "Client C reduced cybersecurity risks by 50%.",
    ],
    cta:
      "Ready to improve your IT infrastructure? Contact our team for a free consultation.",
  },

  cloud: {
    number: "02",
    title: "Cloud Solutions",
    subtitle: "Transform Your Business with Expert Cloud Solutions",
    description:
      "In today's digital landscape, the cloud is no longer an option—it is a necessity. With 9+ years of experience, we specialize in delivering cloud solutions and services that help businesses innovate, scale, and thrive.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Choose Our Cloud Solutions?",
    why: [
      "9+ Years Expertise",
      "End-to-End Services",
      "Proven Results",
      "24/7 Support",
    ],
    sections: [
      {
        title: "Our Cloud Services",
        items: [
          "Cloud Migration Services",
          "Cloud Infrastructure Management",
          "Cloud Security Solutions",
          "Cloud Cost Optimization",
          "Cloud Backup & Disaster Recovery",
          "Cloud Consulting & Strategy",
          "DevOps & Cloud Automation",
          "Managed Cloud Services",
          "Private, Public & Hybrid Cloud",
        ],
      },
    ],
    benefits: [
      "Scalability",
      "Cost Savings",
      "Enhanced Security",
      "Improved Collaboration",
      "Business Continuity",
    ],
    caseStudies: [
      "Client A achieved 40% cost savings through cloud optimization.",
      "Client B improved performance and scalability through hybrid cloud solutions.",
      "Client C improved data security and compliance.",
    ],
    cta:
      "Ready to transform your business with cloud technology? Contact us for a free consultation.",
  },

  "sap-hana": {
    number: "03",
    title: "SAP Business One & HANA",
    subtitle: "Smarter Business Management with SAP",
    description:
      "We provide robust, scalable, and efficient SAP Business One solutions powered by SAP HANA for small and medium-sized enterprises. Our services include SAP deployments, migrations, and cloud solutions that support faster processing, security, and real-time business insights.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Choose SAP HANA?",
    why: [
      "In-Memory Database Technology",
      "Faster Data Processing",
      "Real-Time Analytics",
      "Improved Business Decisions",
      "Efficient Handling of Larger Datasets and Reports",
    ],
    sections: [
      {
        title: "SAP Business One & HANA Services",
        items: [
          "SAP B1 HANA Cloud Migration to AWS and Microsoft Azure",
          "SQL to HANA Migration",
          "New SAP B1 HANA Server Deployment",
          "SAP B1 HANA Cloud Control Center Deployment & Maintenance",
        ],
      },
      {
        title: "Why Choose PASSPro for SAP?",
        items: [
          "16+ Years of Expertise in SAP Deployments",
          "93+ Successful SAP HANA Deployments and Migrations",
          "Customized Solutions",
          "Proven Expertise",
          "Optimized Performance",
          "End-to-End Support",
        ],
      },
    ],
    benefits: [],
    caseStudies: [],
    cta:
      "Looking for SAP Business One and HANA solutions? Contact our team.",
  },

  "software-development": {
    number: "04",
    title: "Software Development",
    subtitle: "Custom Software Solutions for Your Business",
    description:
      "We develop custom software solutions for small and medium-sized enterprises. Our solutions help improve business operations, increase productivity, and support business growth.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Do SMEs Need Custom Software?",
    why: [
      "Customized Solutions",
      "Affordable Pricing",
      "Scalable Systems",
      "Expert Team",
      "Seamless Integration",
      "24/7 Support",
    ],
    sections: [
      {
        title: "Our Software Development Services",
        items: [
          "Custom Business Applications",
          "Web Development Services",
          "Mobile App Development (iOS & Android)",
          "ERP & CRM Solutions",
          "Cloud-Based Software Solutions",
          "E-Commerce Platform Development",
        ],
      },
    ],
    benefits: [
      "Improved Efficiency",
      "Enhanced Customer Experience",
      "Data-Driven Decisions",
      "Competitive Advantage",
      "Cost Savings",
    ],
    caseStudies: [],
    cta:
      "Have a software idea? Contact us to discuss your requirements.",
  },

  "it-products": {
    number: "05",
    title: "IT Products & Solutions",
    subtitle: "Your One-Stop Destination for IT Products in Tamil Nadu",
    description:
      "We offer reliable and affordable IT products, including laptops, desktops, servers, networking products, software, and peripherals for businesses and individuals.",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Choose PASSPro for IT Products?",
    why: [
      "Wide Range of Products",
      "Affordable Prices",
      "Expert Support",
    ],
    sections: [
      {
        title: "Our IT Products",
        items: [
          "Laptops, Desktops & Workstations",
          "Networking Solutions – Routers, Switches & Wireless Access Points",
          "Software Solutions – Operating Systems, Productivity & Antivirus",
          "Storage Devices – SSDs, HDDs & External Drives",
          "Printers & Scanners",
          "Accessories – Keyboards, Mice & Monitors",
        ],
      },
    ],
    benefits: [],
    caseStudies: [],
    cta:
      "Looking for reliable IT products? Contact our team for assistance.",
  },

  "web-applications": {
    number: "06",
    title: "Web Application Solutions",
    subtitle: "Powerful Web Applications for Modern Businesses",
    description:
      "We develop dynamic and user-friendly web applications designed around your business goals. Our solutions help improve efficiency, customer engagement, and business growth.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Partner with PASSPro?",
    why: [
      "Expertise and Experience",
      "Custom Solutions",
      "User-Centric Design",
      "Scalable and Flexible Applications",
      "Cutting-Edge Technologies",
      "Secure and Robust Solutions",
    ],
    sections: [
      {
        title: "Our Web Application Services",
        items: [
          "Custom Web Application Development",
          "Responsive Design",
          "E-Commerce Solutions – Product Management, Secure Payment Gateways & Personalized Experiences",
          "API Integration",
          "Progressive Web Apps (PWAs) – Offline Support, Push Notifications & Fast Loading",
          "Maintenance and Support",
          "SEO-Friendly Development",
        ],
      },
    ],
    benefits: [],
    caseStudies: [],
    cta:
      "Have a web application project in mind? Contact us today.",
  },

  "mobile-applications": {
    number: "07",
    title: "Mobile Application Solutions",
    subtitle: "Innovative Mobile Applications for Your Business",
    description:
      "We provide mobile application solutions with user-friendly experiences, robust functionality, and scalable designs to support your business needs.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Choose Our Mobile App Solutions?",
    why: [
      "Experienced Team",
      "Agile Methodology",
      "Scalability",
      "Security",
    ],
    sections: [
      {
        title: "Custom Mobile App Development",
        items: [
          "Custom Android Applications",
          "Custom iOS Applications",
        ],
      },
      {
        title: "End-to-End Mobile App Development",
        items: [
          "UI/UX Design",
          "Native and Cross-Platform Development",
          "Integration Services",
          "Maintenance and Support",
        ],
      },
      {
        title: "Industry-Specific Mobile Applications",
        items: [
          "E-Commerce Apps",
          "On-Demand Service Apps",
          "Enterprise Mobility Solutions",
          "Customer Engagement Apps",
        ],
      },
    ],
    benefits: [],
    caseStudies: [],
    cta:
      "Want to build a mobile application? Contact our team today.",
  },

  pos: {
    number: "08",
    title: "POS Solutions",
    subtitle: "Smart Point of Sale Solutions for Your Business",
    description:
      "We provide Point of Sale (POS) solutions for retail and healthcare businesses. Our solutions help improve business operations, enhance customer experience, and support business growth.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=90",
    features: commonFeatures,
    whyTitle: "Why Choose Our POS Solutions?",
    why: [
      "Tailored for Your Business",
      "User-Friendly Interface",
      "24/7 Support",
      "Cloud Integration",
    ],
    sections: [
      {
        title: "Retail POS Solutions",
        items: [
          "Seamless Transaction Processing",
          "Real-Time Inventory Management",
          "Customer Engagement",
          "Multi-Store Capability",
        ],
      },
      {
        title: "Fashion POS Solutions",
        items: [
          "Advanced Product Categorization – Style, Size & Color",
          "Barcode Scanning",
          "Customer Relationship Management (CRM)",
          "Inventory Insights",
        ],
      },
      {
        title: "Healthcare POS Solutions",
        items: [
          "Prescription Management",
          "Regulatory Compliance",
          "Sales Analytics",
          "Barcode Integration",
        ],
      },
    ],
    benefits: [],
    caseStudies: [],
    cta:
      "Looking for a POS solution for your business? Contact PASSPro today.",
  },
};

// ==========================================
// 3. SOLUTION DETAILS COMPONENT
// ==========================================

function SolutionDetails() {
  const { solutionId } = useParams();

  const solution = solutionsData[solutionId];

  const solutionEntries = Object.entries(solutionsData);

  const currentIndex = solutionEntries.findIndex(
    ([id]) => id === solutionId
  );

  // Handle invalid solution URL
  if (!solution) {
    return (
      <main className="solution-not-found">
        <div className="solution-container">
          <span className="solution-eyebrow">
            PASSPro COMPUTERS
          </span>

          <h1>Solution Not Found</h1>

          <p>
            The solution you are looking for does not exist.
            Please explore our other solutions.
          </p>

          <Link
            to="/solutions"
            className="solution-cta-button"
          >
            Explore All Solutions <span>↗</span>
          </Link>
        </div>
      </main>
    );
  }

  // Previous and next solution navigation
  const previousIndex =
    (currentIndex - 1 + solutionEntries.length) %
    solutionEntries.length;

  const nextIndex =
    (currentIndex + 1) % solutionEntries.length;

  const previousSolution = solutionEntries[previousIndex];
  const nextSolution = solutionEntries[nextIndex];

  return (
    <main className="solution-details-page">

      {/* 1. BREADCRUMB */}

      <div className="solution-breadcrumb">
        <div className="solution-container">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/solutions">Solutions</Link>
          <span>/</span>

          <span className="solution-breadcrumb-current">
            {solution.title}
          </span>
        </div>
      </div>

      {/* 2. HERO SECTION */}

      <section className="solution-hero">

        <img
          src={solution.image}
          alt={`${solution.title} - PASSPro Computers`}
          className="solution-hero-image"
          loading="eager"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <div className="solution-hero-overlay"></div>

        <div className="solution-container">
          <div className="solution-hero-content">

            <span className="solution-number">
              SOLUTION {solution.number} / 08
            </span>

            <h1>{solution.title}</h1>

            <h2>{solution.subtitle}</h2>

            <p>{solution.description}</p>

            <div className="solution-hero-actions">

              <Link
                to="/#contact"
                className="solution-cta-button"
              >
                Discuss Your Project <span>↗</span>
              </Link>

              <Link
                to="/solutions"
                className="solution-secondary-button"
              >
                Explore Solutions
              </Link>

            </div>
          </div>
        </div>

        <div className="solution-hero-bottom">
          <span>PASSPro COMPUTERS</span>

          <span>
            TECHNOLOGY THAT MOVES BUSINESS FORWARD
          </span>
        </div>

      </section>

      {/* 3. COMMON FEATURES */}

      {solution.features?.length > 0 && (
        <section className="solution-features">
          <div className="solution-container">

            <div className="solution-feature-grid">
              {solution.features.map((feature, index) => (
                <div
                  className="solution-feature-card"
                  key={`${solution.number}-feature-${index}`}
                >
                  <span className="solution-feature-icon">
                    ✓
                  </span>

                  <h3>{feature}</h3>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 4. WHY CHOOSE PASSPro */}

      {solution.why?.length > 0 && (
        <section className="solution-why">
          <div className="solution-container">

            <div className="solution-section-heading">
              <span>WHY PASSPro</span>

              <h2>{solution.whyTitle}</h2>

              <p>
                Discover how our experience and solutions
                support your business technology requirements.
              </p>
            </div>

            <div className="solution-why-grid">
              {solution.why.map((item, index) => (
                <article
                  className="solution-why-card"
                  key={`${solution.number}-why-${index}`}
                >
                  <span className="solution-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="solution-why-card-content">
                    <span className="solution-why-line"></span>
                    <p>{item}</p>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 5. OUR SERVICES */}

      {solution.sections?.length > 0 && (
        <section className="solution-services">
          <div className="solution-container">

            <div className="solution-section-heading">
              <span>WHAT WE OFFER</span>

              <h2>Explore Our Services</h2>

              <p>
                Discover the services and capabilities
                available under {solution.title}.
              </p>
            </div>

            <div className="solution-service-sections">
              {solution.sections.map((section, sectionIndex) => (
                <div
                  className="solution-service-group"
                  key={`${solution.number}-section-${sectionIndex}`}
                >
                  <div className="solution-service-group-heading">
                    <span>
                      SERVICE GROUP{" "}
                      {String(sectionIndex + 1).padStart(2, "0")}
                    </span>

                    <h3>{section.title}</h3>
                  </div>

                  <div className="solution-service-grid">
                    {section.items.map((item, itemIndex) => (
                      <article
                        className="solution-service-card"
                        key={`${solution.number}-${sectionIndex}-${itemIndex}`}
                      >
                        <div className="solution-service-card-top">
                          <span className="solution-service-icon">
                            ✦
                          </span>

                          <span className="solution-service-index">
                            {String(itemIndex + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <p>{item}</p>

                        <span className="solution-service-arrow">
                          ↗
                        </span>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 6. BUSINESS BENEFITS */}

      {solution.benefits?.length > 0 && (
        <section className="solution-benefits">
          <div className="solution-container">

            <div className="solution-section-heading">
              <span>BUSINESS ADVANTAGES</span>

              <h2>Benefits of Our Solutions</h2>

              <p>
                Technology solutions designed to support
                better business operations.
              </p>
            </div>

            <div className="solution-benefit-grid">
              {solution.benefits.map((benefit, index) => (
                <div
                  className="solution-benefit-card"
                  key={`${solution.number}-benefit-${index}`}
                >
                  <span className="solution-benefit-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="solution-benefit-check">
                    ✓
                  </span>

                  <h3>{benefit}</h3>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 7. SUCCESS STORIES */}

      {solution.caseStudies?.length > 0 && (
        <section className="solution-case-studies">
          <div className="solution-container">

            <div className="solution-section-heading">
              <span>OUR EXPERIENCE</span>

              <h2>Success Stories</h2>

              <p>
                Examples of outcomes described for
                our solution services.
              </p>
            </div>

            <div className="solution-case-grid">
              {solution.caseStudies.map((study, index) => (
                <article
                  className="solution-case-card"
                  key={`${solution.number}-case-${index}`}
                >
                  <span className="solution-case-number">
                    CASE STUDY{" "}
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="solution-case-icon">
                    ↗
                  </div>

                  <p>{study}</p>

                  <span className="solution-case-line"></span>
                </article>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 8. FINAL CONTACT SECTION */}

      <section className="solution-final-cta">
        <div className="solution-container">

          <div className="solution-cta-content">
            <span>LET'S WORK TOGETHER</span>

            <h2>
              Let's Build Something Better Together
            </h2>

            <p>{solution.cta}</p>

            <Link
              to="/#contact"
              className="solution-cta-button"
            >
              Get in Touch <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

      {/* 9. PREVIOUS / NEXT SOLUTIONS */}

      <section className="solution-navigation">
        <div className="solution-container">

          <div className="solution-navigation-grid">

            <Link
              to={`/solutions/${previousSolution[0]}`}
              className="solution-navigation-card"
            >
              <span>← PREVIOUS SOLUTION</span>
              <h3>{previousSolution[1].title}</h3>
            </Link>

            <Link
              to={`/solutions/${nextSolution[0]}`}
              className="solution-navigation-card solution-navigation-next"
            >
              <span>NEXT SOLUTION →</span>
              <h3>{nextSolution[1].title}</h3>
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}

export default SolutionDetails;
