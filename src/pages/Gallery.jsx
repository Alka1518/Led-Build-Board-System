import React from "react";
import img from "../assets/gallery.png";
import img1 from "../assets/gallery1.png";
import img2 from "../assets/gallery2.png";
import img3 from "../assets/gallery3.png";
import img4 from "../assets/gallery4.png";
import img5 from "../assets/gallery5.png";
import img6 from "../assets/gallery6.png";
import img7 from "../assets/gallery7.png";
import img8 from "../assets/gallery8.png";
import img9 from "../assets/gallery9.png";
import img10 from "../assets/gallery10.png";
import img11 from "../assets/gallery11.png";
import { Link } from "react-router-dom";

function Gallery() {
  const images = [
    img, img1, img2, img3, img4, img5,
    img6, img7, img8, img9, img10, img11
  ];

  return (
    <div className="container py-5" style={{ marginTop: "100px" }}>

      {/* HEADING */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">Our Gallery</h2>
        <p className="text-muted">
          Explore our recent work and installations
        </p>
      </div>

      {/* GALLERY GRID */}
      <div className="row g-4">
        {images.map((image, index) => (
          <div className="col-sm-6 col-md-4" key={index}>
            <div className="card h-100 shadow-sm border-0">

              {/* IMAGE */}
              <div className="overflow-hidden" style={{ height: "220px" }}>
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="img-fluid w-100 h-100"
                  style={{ objectFit: "contain" }}
                />
              </div>

              {/* CONTENT */}
              <div className="card-body text-center">
                <h6 className="fw-bold">
                  LED Sign Project {index + 1}
                </h6>

                <small className="text-muted d-block mb-3">
                  Outdoor Branding
                </small>

                {/* ✅ IMPORTANT CHANGE HERE */}
                <Link
                  to="/view-project"
                  state={{
                    image: image,
                    title: `LED Sign Project ${index + 1}`,
                    rating: 4.5,
                    description:
                      "This LED sign project is designed with premium quality materials and advanced LED technology suitable for outdoor branding and advertising."
                  }}
                  className="btn btn-outline-dark btn-sm"
                >
                  View Details
                </Link>

              </div>

            </div>
          </div>
        ))}
      </div>

      {/* CALL TO ACTION */}
      <div className="bg-dark text-white text-center rounded p-5 mt-5">
        <h3 className="fw-bold mb-3">
          Looking for Custom LED Signage?
        </h3>

        <p className="mb-4">
          We create attractive, durable and high-quality LED display boards
          for shops, showrooms and businesses.
        </p>

        <Link to="/contact" className="btn btn-light fw-bold px-4">
          Get Free Quote
        </Link>
      </div>

    </div>
  );
}

export default Gallery;
