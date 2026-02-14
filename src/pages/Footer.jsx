import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaTelegramPlane
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5">
      <div className="container">
        <div className="row gy-4">

          {/* ===== Brand Info ===== */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3">LED Build Board</h5>
            <p className="text-secondary small">
              Build your custom LED display boards with high quality components,
              trusted controllers and reliable power solutions.
            </p>
          </div>

          {/* ===== Quick Links ===== */}
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-secondary text-decoration-none">Home</a>
              </li>
              <li className="mb-2">
                <a href="/build" className="text-secondary text-decoration-none">Build Board</a>
              </li>
               <li className="mb-2">
                <a href="/build" className="text-secondary text-decoration-none">Service</a>
              </li>
              <li className="mb-2">
                <a href="/gallery" className="text-secondary text-decoration-none">Gallery</a>
              </li>
              <li>
                <a href="/contact" className="text-secondary text-decoration-none">Contact</a>
              </li>
            </ul>
          </div>

          {/* ===== Social Channels (REPLACED Build Board) ===== */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-semibold mb-3">Follow Us</h6>
            <ul className="list-unstyled small">

              <li className="mb-2">
                <a
                  href="https://facebook.com/sonanielectronics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary text-decoration-none"
                >
                  <FaFacebookF className="me-2" /> sonanielectronics
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="https://instagram.com/teztechsurat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary text-decoration-none"
                >
                  <FaInstagram className="me-2" /> @teztechsurat
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="https://youtube.com/channel/UClnVtvv2SOz8z4-d4OGTgSw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary text-decoration-none"
                >
                  <FaYoutube className="me-2" /> YouTube
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="https://wa.me/919403892189"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary text-decoration-none"
                >
                  <FaWhatsapp className="me-2" /> WhatsApp
                </a>
              </li>

              <li>
                <a
                  href="https://t.me/teztechin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary text-decoration-none"
                >
                  <FaTelegramPlane className="me-2" /> Telegram
                </a>
              </li>

            </ul>
          </div>

          {/* ===== Contact ===== */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-semibold mb-3">Contact Us</h6>
            <p className="text-secondary small mb-2">
              <FaMapMarkerAlt className="me-2" /> Surat, India
            </p>
            <p className="text-secondary small mb-2">
              <FaPhoneAlt className="me-2" /> +91 90164 22850
            </p>
            <p className="text-secondary small">
              <FaEnvelope className="me-2" />  info@teztech.in
            </p>
          </div>

        </div>

        {/* ===== Bottom Bar ===== */}
        <div className="text-center border-top border-secondary mt-4 pt-3 pb-2 small text-secondary">
          © 2026 SONANI ELECTRONICS. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
