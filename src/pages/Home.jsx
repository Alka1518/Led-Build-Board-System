import React from "react";
import heroImage from "../assets/home.png";
import "../css/home.css";
import { FaYoutube, FaFacebookF, FaInstagram } from "react-icons/fa";
import alkaImage from "../assets/alka.jpeg";
import {
  FaMicrochip,
  FaLightbulb,
  FaCogs,
  FaPlug,
  FaProjectDiagram,
  FaThLarge,
  FaBox,
  FaTools,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaStar
} from "react-icons/fa";

const buildCategories = [
  { title: "POLY SHEET", icon: <FaBox /> },
  { title: "LED PRODUCTS", icon: <FaLightbulb /> },
  { title: "SCROLLING LED DISPLAY BOARDS", icon: <FaThLarge /> },
  { title: "LED CONTROLLER", icon: <FaMicrochip /> },
  { title: "SMPS POWER SUPPLY", icon: <FaPlug /> },
  { title: "SD CARDS", icon: <FaBox /> },
  { title: "CONNECTOR AND SWITCHES", icon: <FaTools /> },
  { title: "IC", icon: <FaMicrochip /> },
  { title: "PCB", icon: <FaProjectDiagram /> },
  { title: "MODULES & SENSORS", icon: <FaCogs /> },
  { title: "WIRES & CABLES", icon: <FaTools /> },
  { title: "FRAMING MATERIALS", icon: <FaBox /> },
  { title: "NYLON CABLE TIES", icon: <FaBox /> },
  { title: "PELTIER & ACC", icon: <FaCogs /> },
  { title: "SOFTWARES & OTHER", icon: <FaThLarge /> },
  { title: "KNOWLEDGE CENTRE", icon: <FaProjectDiagram /> },
  { title: "ELE. COMPONENT", icon: <FaMicrochip /> },
  { title: "ENCLOSURES", icon: <FaBox /> },
  { title: "ART & CRAFT", icon: <FaThLarge /> },
  { title: "PARTNER NETWORK PRODUCTS", icon: <FaCogs /> },
  { title: "RAW MATERIALS", icon: <FaBox /> },
  { title: "LIGHTING AUTOMATION", icon: <FaLightbulb /> },
  { title: "CORNER", icon: <FaThLarge /> }
];

export default function Home() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div className="w-100 vh-100 position-relative overflow-hidden">
        <img
          src={heroImage}
          alt="LED Board"
          className="w-100 h-100 position-absolute top-0 start-0"
          style={{ objectFit: "cover" }}
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
        ></div>

        <div className="position-relative z-1 h-100 d-flex align-items-center">
          <div className="container">
            <div className="col-lg-6 text-white">
              <h1 className="fw-bold display-4">
                Build Your Custom <br />
                <span className="text-warning">LED Board</span>
              </h1>

              <p className="mt-4 fs-5">
                High-quality components to build your own digital display boards
                with controllers, power supplies and more.
              </p>

              <div className="mt-4">
                <a href="/build" className="btn btn-warning btn-lg me-3">
                  Build Board
                </a>
                <a href="/gallery" className="btn btn-outline-light btn-lg">
                  View Gallery
                </a>

                {/* SOCIAL LINKS UPDATED */}
                <div className="mt-4 d-flex gap-4">
                  <a
                    href="https://facebook.com/sonanielectronics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light fs-4"
                  >
                    <FaFacebookF />
                  </a>

                  <a
                    href="https://instagram.com/teztechsurat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light fs-4"
                  >
                    <FaInstagram />
                  </a>

                  <a
                    href="https://youtube.com/channel/UClnVtvv2SOz8z4-d4OGTgSw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light fs-4"
                  >
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BUILD BOARD CATEGORIES ================= */}
      <section className="py-5 bg-light">
        <h2 className="text-center fw-bold mb-2">
          Build Board Categories
        </h2>
        <p className="text-center text-muted mb-5">
          Choose components to create your custom LED board
        </p>

        <div className="container">
          <div className="row g-4 justify-content-center">
            {buildCategories.map((item, i) => (
              <div className="col-6 col-md-4 col-lg-3" key={i}>
                <div
                  className="card h-100 text-center border-0 shadow-sm rotate-card"
                  style={{ cursor: "pointer" }}
                >
                  <div className="card-body">
                    <div className="fs-2 text-warning mb-3">
                      {item.icon}
                    </div>
                    <h6 className="fw-semibold">{item.title}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            How Build Board Works
          </h2>

          <div className="row g-4 text-center">
            {[1, 2, 3, 4].map((step, index) => (
              <div className="col-12 col-md-6 col-lg-3" key={index}>
                <div className="p-4 border rounded h-100">
                  <div className="fs-1 text-warning fw-bold mb-3">{step}</div>
                  <h5 className="fw-semibold">
                    {step === 1 && "Choose Category"}
                    {step === 2 && "Select Specifications"}
                    {step === 3 && "Add to Build Board"}
                    {step === 4 && "Checkout & Order"}
                  </h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Why Choose Us</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <FaShippingFast className="fs-1 text-warning mb-3" />
              <h6>Fast & Secure Delivery</h6>
            </div>
            <div className="col-md-4">
              <FaShieldAlt className="fs-1 text-warning mb-3" />
              <h6>100% Secure Payment</h6>
            </div>
            <div className="col-md-4">
              <FaHeadset className="fs-1 text-warning mb-3" />
              <h6>24/7 Support</h6>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
<section className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold mb-5">What Our Clients Say</h2>
    <div className="row g-4">
      
      <div className="col-md-4">
        <div className="p-4 border rounded shadow-sm">
          <img
            src={alkaImage}
            alt="Client"
            className="rounded-circle mb-3"
            width="80"
            height="80"
            style={{ objectFit: "cover" }}
          />
          <FaStar className="text-warning mb-2" />
          <p className="text-muted">
            Excellent LED quality and fast service.
          </p>
          <h6 className="fw-bold">Alka Kumari</h6>
        </div>
      </div>

      <div className="col-md-4">
        <div className="p-4 border rounded shadow-sm">
          <img
            src={alkaImage}
            alt="Client"
            className="rounded-circle mb-3"
            width="80"
            height="80"
            style={{ objectFit: "cover" }}
          />
          <FaStar className="text-warning mb-2" />
          <p className="text-muted">
            Very professional and reliable team.
          </p>
          <h6 className="fw-bold">Alka Kumari</h6>
        </div>
      </div>

      <div className="col-md-4">
        <div className="p-4 border rounded shadow-sm">
          <img
            src={alkaImage}
            alt="Client"
            className="rounded-circle mb-3"
            width="80"
            height="80"
            style={{ objectFit: "cover" }}
          />
          <FaStar className="text-warning mb-2" />
          <p className="text-muted">
            Best custom LED board service in market.
          </p>
          <h6 className="fw-bold">Alka Kumari</h6>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ================= FINAL CTA ================= */}
<div className="container text-center mb-5">
  <h2 className="fw-bold mb-3">
    Ready to Build Your LED Board?
  </h2>

  <a href="/contact" className="btn btn-outline-dark btn-lg">
    Need Help?
  </a>
</div>
    </>
  );
}
