import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchPage() {
  const navigate = useNavigate();

  // 🛍️ Dummy Products (yaha apne products daal sakte ho)
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: 1999,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 2,
      title: "Smart Watch",
      price: 2999,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 3,
      title: "Bluetooth Speaker",
      price: 1499,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 4,
      title: "Gaming Mouse",
      price: 999,
      image: "https://via.placeholder.com/200",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  // 🔎 Filter Products
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🛒 Add to Cart
  const addToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const productExists = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (productExists) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: 1 },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    navigate("/cart");
  };

  return (
    <div className="container py-5" style={{ marginTop: "90px" }}>
      
      {/* Heading */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-dark">🔎 Search Products</h2>
      </div>

      {/* Search Input */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control form-control-lg shadow-sm"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Products */}
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card border-0 shadow-sm h-100 text-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="img-fluid p-3"
                  style={{
                    height: "180px",
                    objectFit: "contain",
                  }}
                />

                <div className="card-body">
                  <h6 className="fw-bold">
                    {product.title}
                  </h6>

                  <p className="text-success fw-bold">
                    ₹ {product.price}
                  </p>

                  <button
                    className="btn btn-dark btn-sm"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center mt-4">
            <h5>No products found 😔</h5>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchPage;
