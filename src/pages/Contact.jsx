import React from "react";
import contactImg from "../assets/contact.png";

function Contact() {
  return (
    <div
      className="container"
      style={{ marginTop: "120px", marginBottom: "120px" }}
    >
      {/* MAIN HEADING */}
      <h2 className="text-center fw-bold mb-5 text-dark">
        Get in Touch With Us
      </h2>

      {/* CONTACT SECTION */}
      <div className="row align-items-stretch justify-content-center mb-5">
        {/* LEFT IMAGE */}
        <div className="col-md-6 mb-4 mb-md-0">
          <div className="h-100">
            <img
              src={contactImg}
              alt="Contact Us"
              className="img-fluid rounded shadow h-100 w-100"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="col-md-6">
          <div className="card shadow border-0 h-100">
            <div className="card-body p-4 d-flex flex-column justify-content-center">
              <h3 className="text-center fw-bold mb-3 text-dark">
                Contact Us
              </h3>

              <p className="text-center text-muted mb-4">
                We’d love to hear from you. Please fill out the form below.
              </p>

              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Write your message"
                ></textarea>
              </div>

              <button className="btn btn-warning w-100 fw-semibold mt-2">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LOCATION SECTION */}
      <div className="text-center mb-4">
        <h3 className="fw-bold text-dark mb-2">Our Location</h3>
        <p className="text-dark">
          La Pino’z Pizza – Singanpor, Ved Road, Shop No. 68 and 69,
          Silver Stone Arcade, Ved Road, Village Singanpor,
          Surat, Gujarat
        </p>
      </div>

      {/* GOOGLE MAP */}
      <div className="rounded shadow overflow-hidden mb-4">
        <iframe
          title="La Pinoz Pizza Singanpor"
          src="https://www.google.com/maps?q=La%20Pinoz%20Pizza%20Singanpor%20Surat&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* BUSINESS TIMING (ADDED) */}
      <div className="text-center">
        <h2 className="text-warning fw-bold text-dark mb-2">Customer Support Available 7 Days</h2>
        <h4 className="fw-bold text-dark mb-2">Business Hours</h4>
        <p className="mb-1 text-dark">Monday – Sunday</p>
        <p className="text-dark">9:00 AM – 6:00 PM</p>
      </div>
    </div>
  );
}

export default Contact;
