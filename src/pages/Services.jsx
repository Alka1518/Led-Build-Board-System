import React, { useState } from "react";
import service1 from "../assets/service1.png";
import service2 from "../assets/service2.png";
import service3 from "../assets/service3.png";
import service4 from "../assets/service4.png";
import clientImg from "../assets/alka.jpeg";

function Services() {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      img: service1,
      title: "LED Display Boards",
      desc: "High-quality LED display boards for shops and showrooms.",
      longDesc:
        "Our LED display boards are bright, durable, energy-efficient and suitable for indoor & outdoor branding.",
      rating: 4.5,
      points: [
        "High brightness LEDs",
        "Weather resistant",
        "Low power consumption",
        "Long life span"
      ]
    },
    {
      img: service2,
      title: "Signage Solutions",
      desc: "Indoor & outdoor signage solutions to boost visibility.",
      longDesc:
        "We design attractive signage boards that enhance brand presence and customer engagement.",
      rating: 4.2,
      points: [
        "Indoor & outdoor signage",
        "Premium materials",
        "Custom sizes",
        "Eye-catching designs"
      ]
    },
    {
      img: service3,
      title: "Custom Board Design",
      desc: "Customized designs as per brand and space.",
      longDesc:
        "Get fully customized LED board designs based on your branding, size and budget.",
      rating: 4.7,
      points: [
        "Brand-based design",
        "Multiple color options",
        "Unique patterns",
        "Modern layouts"
      ]
    },
    {
      img: service4,
      title: "Installation & Support",
      desc: "Professional installation with after-sales support.",
      longDesc:
        "Our expert technicians ensure safe installation and reliable maintenance support.",
      rating: 4.6,
      points: [
        "Expert installation",
        "Quick setup",
        "Maintenance support",
        "On-site service"
      ]
    }
  ];

  return (
    <div className="container" style={{ marginTop: "120px", marginBottom: "120px" }}>

      <h2 className="text-center fw-bold mb-3">Our Services</h2>
      <p className="text-center text-muted mb-5">
        Complete LED board & signage solutions under one roof
      </p>

      {/* SERVICES */}
      <div className="row g-4">
        {services.map((service, index) => (
          <div className="col-sm-6 col-md-3" key={index}>
            <div className="card border-0 shadow h-100 text-center">
              <img
                src={service.img}
                alt={service.title}
                className="img-fluid"
                style={{ height: "170px", objectFit: "contain", padding: "20px" }}
              />
              <div className="card-body">
                <h6 className="fw-bold">{service.title}</h6>

                <div className="mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{
                        color:
                          i < Math.round(service.rating)
                            ? "#f4c150"
                            : "#ccc"
                      }}
                    >
                      ★
                    </span>
                  ))}
                  <small className="text-muted ms-1">
                    ({service.rating})
                  </small>
                </div>

                <p className="text-muted small">{service.desc}</p>

                <button
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => setActiveService(service)}
                >
                  Know More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* WHY CHOOSE US */}
      <div className="row text-center mt-5">
        <h4 className="fw-bold mb-4">Why Choose Us?</h4>
        <div className="col-md-3">✔ Quality Products</div>
        <div className="col-md-3">✔ Affordable Pricing</div>
        <div className="col-md-3">✔ Expert Team</div>
        <div className="col-md-3">✔ After Sales Support</div>
      </div>

      {/* STATS */}
      <div className="row text-center mt-5">
        <div className="col-md-3"><h3>10+</h3><p>Years Experience</p></div>
        <div className="col-md-3"><h3>500+</h3><p>Projects</p></div>
        <div className="col-md-3"><h3>300+</h3><p>Happy Clients</p></div>
        <div className="col-md-3"><h3>24/7</h3><p>Support</p></div>
      </div>

      {/* CTA */}
      <div className="text-center mt-5">
        <h4 className="fw-bold mb-3">Need a Custom LED Solution?</h4>
        <a href="/contact" className="btn btn-dark px-4">
          Contact Us
        </a>
      </div>

      {/* HOW WE WORK */}
      <div className="mt-5">
        <h4 className="text-center fw-bold mb-4">How We Work</h4>
        <div className="row text-center">
          <div className="col-md-3">📞 Consultation</div>
          <div className="col-md-3">🎨 Design</div>
          <div className="col-md-3">⚙ Manufacturing</div>
          <div className="col-md-3">🔧 Installation</div>
        </div>
      </div>

      {/* SERVICE HIGHLIGHTS */}
      <div className="mt-5">
        <h4 className="text-center fw-bold mb-4">Service Highlights</h4>
        <div className="row text-center">
          <div className="col-md-4">✅ ISO Quality Materials</div>
          <div className="col-md-4">✅ Latest LED Technology</div>
          <div className="col-md-4">✅ On-Time Delivery</div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="mt-5">
        <h4 className="text-center fw-bold mb-4">What Our Clients Say</h4>
        <div className="row">
          {[1,2,3].map((_,index)=>(
            <div className="col-md-4" key={index}>
              <div className="card p-3 shadow-sm text-center">
                <img
                  src={clientImg}
                  alt="Client"
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    margin: "0 auto 10px"
                  }}
                />
                {index === 1 ? "⭐⭐⭐⭐☆" : "⭐⭐⭐⭐⭐"}
                <p className="small mt-2">
                  {index === 0 && "Excellent quality and fast service."}
                  {index === 1 && "Very professional team."}
                  {index === 2 && "Highly recommended signage service."}
                </p>
                <strong>
                  {index === 0 && "- Shop Owner"}
                  {index === 1 && "- shop Manager"}
                  {index === 2 && "- Business Owner"}
                </strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {activeService && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">{activeService.title}</h5>
                <button
                  className="btn-close"
                  onClick={() => setActiveService(null)}
                ></button>
              </div>

              <div className="modal-body">
                <p>{activeService.longDesc}</p>
                <ul>
                  {activeService.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <div>Rating: ⭐ {activeService.rating}</div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-dark"
                  onClick={() => setActiveService(null)}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Services;
