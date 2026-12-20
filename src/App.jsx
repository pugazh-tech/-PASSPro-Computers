
import "./App.css";

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { getBackendMessage } from "./services/api";

import Navbar from "./components/Navbar";
import Hero3D from "./components/Hero3D";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Footer from "./components/Footer";

import Solutions from "./pages/Solutions";
import SolutionDetails from "./pages/SolutionDetails";
import Enquiry from "./pages/Enquiry";
import ContactPage from "./pages/ContactPage";

// ======================================
// HOME PAGE
// ======================================

function Home({ backendMessage, backendError }) {
  return (
    <>
      <section className="hero" id="home">

        <div className="hero-content">

          <p className="hero-label">
            INNOVATION • TECHNOLOGY • POSSIBILITIES
          </p>

          <h1>
            Powering Your
            <br />
            <span>Digital Future.</span>
          </h1>

          <p className="hero-description">
            We combine computer technology, software development
            and intelligent solutions to help businesses move forward.
          </p>

          <div className="hero-buttons">

            <a href="#services" className="primary-button">
              Explore Our Services ↗
            </a>

            <a href="#about" className="secondary-button">
              Discover PASSPro
            </a>

          </div>

          <div className="hero-bottom">
            <span>01 / TECHNOLOGY PARTNER</span>
            <span>DESIGNED FOR WHAT'S NEXT</span>
          </div>

        </div>

        <Hero3D />

      </section>

      <Services />

      <Projects />

      <About />

      {/* BACKEND STATUS */}

      <div className="backend-status">
        <p>
          Backend Status:{" "}
          <span
            style={{
              color: backendError ? "#ef4444" : "#22c55e"
            }}
          >
            {backendMessage || "Connecting to backend..."}
          </span>
        </p>
      </div>

    </>
  );
}

// ======================================
// MAIN APP
// ======================================

function App() {

  const [backendMessage, setBackendMessage] = useState("");
  const [backendError, setBackendError] = useState(false);

  useEffect(() => {

    getBackendMessage()
      .then((data) => {
        setBackendMessage(data.message);
        setBackendError(false);
      })
      .catch(() => {
        setBackendMessage("Backend connection failed");
        setBackendError(true);
      });

  }, []);

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={
            <Home
              backendMessage={backendMessage}
              backendError={backendError}
            />
          }
        />

        {/* SOLUTIONS PAGE */}

        <Route
          path="/solutions"
          element={<Solutions />}
        />

        {/* INDIVIDUAL SOLUTION DETAILS */}

        <Route
          path="/solutions/:solutionId"
          element={<SolutionDetails />}
        />

        {/* ENQUIRY PAGE */}

        <Route
          path="/enquiry"
          element={<Enquiry />}
        />

        {/* CONTACT PAGE */}

        <Route
          path="/contact"
          element={<ContactPage />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
