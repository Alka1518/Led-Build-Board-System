import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

function ViewProject() {
  const location = useLocation();
  const navigate = useNavigate();
  const project = location.state;
  const [quantity, setQuantity] = useState(1);

  if (!project) {
    return (
      <div className="container text-center mt-5">
        <h3>No Project Data Found</h3>
        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate("/")}
        >
          Go Back
        </button>
      </div>
    );
  }

  const price = 4999;

  // ===============================
  // ✅ ADD TO CART FUNCTION
  // ===============================
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = cart.findIndex(
      (item) => item.title === project.title
    );

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: Date.now(),
        image: project.image,
        title: project.title,
        price: price,
        quantity: quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart 🛒");
    navigate("/cart");
  };

  // ===============================
  // ✅ ADD TO WISHLIST FUNCTION
  // ===============================
  const handleAddToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const alreadyExists = wishlist.find(
      (item) => item.title === project.title
    );

    if (!alreadyExists) {
      wishlist.push({
        id: Date.now(),
        image: project.image,
        title: project.title,
        price: price,
      });

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert("Added to Wishlist ❤️");
    } else {
      alert("Already in Wishlist ❤️");
    }

    navigate("/wishlist");
  };

  return (
    <div className="container py-5" style={{ marginTop: "80px" }}>
      <div className="card shadow-lg border-0 rounded-4 p-4">
        <div className="row align-items-center">

          {/* IMAGE SECTION */}
          <div className="col-md-6 text-center">
            <img
              src={project?.image}
              alt="Product"
              className="img-fluid rounded-4"
              style={{
                maxHeight: "400px",
                objectFit: "contain",
              }}
            />
          </div>

          {/* DETAILS SECTION */}
          <div className="col-md-6">

            <h2 className="fw-bold">{project?.title}</h2>

            {/* Rating */}
            <div className="mb-2">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  style={{
                    color:
                      i < Math.round(project?.rating || 0)
                        ? "#ffc107"
                        : "#ddd",
                    fontSize: "20px",
                  }}
                >
                  ★
                </span>
              ))}
              <span className="ms-2 text-muted">
                ({project?.rating || 0})
              </span>
            </div>

            {/* Price */}
            <h3 className="text-success fw-bold my-3">
              ₹ {price}
            </h3>

            {/* Description */}
            <p className="text-muted">
              {project?.description}
            </p>

            {/* Features */}
            <ul className="text-muted">
              <li>High Brightness LED</li>
              <li>Weather Resistant</li>
              <li>Energy Efficient</li>
              <li>Long Lifespan</li>
              <li>Custom Design Available</li>
            </ul>

            {/* Quantity Selector */}
            <div className="d-flex align-items-center my-3">
              <span className="me-3 fw-bold">Qty:</span>

              <button
                className="btn btn-outline-dark btn-sm"
                onClick={() =>
                  quantity > 1 && setQuantity(quantity - 1)
                }
              >
                -
              </button>

              <span className="mx-3 fw-bold fs-5">
                {quantity}
              </span>

              <button
                className="btn btn-outline-dark btn-sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>

            {/* Buttons */}
            <div className="d-flex flex-wrap gap-3 mt-4">

              <button
                className="btn btn-dark px-4"
                onClick={handleAddToCart}
              >
                Add to Cart 🛒
              </button>

              <button
                className="btn btn-outline-danger px-4"
                onClick={handleAddToWishlist}
              >
                Wishlist ❤️
              </button>

              <Link
                to="/contact"
                className="btn btn-outline-primary px-4"
              >
                Contact
              </Link>

              <button
                className="btn btn-outline-secondary px-4"
                onClick={() => navigate(-1)}
              >
                ← Back
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ViewProject;
