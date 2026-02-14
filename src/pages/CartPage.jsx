import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCart(storedCart);
  }, []);

  const updateQuantity = (id, type) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        if (type === "inc") {
          return { ...item, quantity: item.quantity + 1 };
        } else if (type === "dec" && item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 };
        }
      }
      return item;
    });

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h3>Your Cart is Empty 🛒</h3>
        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate("/")}
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ marginTop: "90px" }}>
      
      {/* ✅ Heading Same as Wishlist */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-dark">
          🛒 Your Shopping Cart ({cart.length})
        </h2>
      </div>

      <div className="card shadow-lg border-0 rounded-4 p-4">

        {cart.map((item) => (
          <div
            key={item.id}
            className="row align-items-center border-bottom py-3"
          >
            {/* Image */}
            <div className="col-md-2 text-center">
              <img
                src={item.image}
                alt="product"
                className="img-fluid rounded"
                style={{ maxHeight: "80px", objectFit: "contain" }}
              />
            </div>

            {/* Title */}
            <div className="col-md-3">
              <h6 className="fw-bold mb-0">{item.title}</h6>
            </div>

            {/* Price */}
            <div className="col-md-2">
              ₹ {item.price}
            </div>

            {/* Quantity Controls */}
            <div className="col-md-3 d-flex align-items-center gap-2">
              <button
                className="btn btn-outline-dark btn-sm"
                onClick={() => updateQuantity(item.id, "dec")}
              >
                -
              </button>

              <span className="fw-bold">{item.quantity}</span>

              <button
                className="btn btn-outline-dark btn-sm"
                onClick={() => updateQuantity(item.id, "inc")}
              >
                +
              </button>
            </div>

            {/* Total */}
            <div className="col-md-1 fw-bold text-success">
              ₹ {item.price * item.quantity}
            </div>

            {/* Remove */}
            <div className="col-md-1 text-end">
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => removeItem(item.id)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        {/* Grand Total */}
        <div className="text-end mt-4">
          <h4 className="fw-bold">
            Grand Total:{" "}
            <span className="text-success">
              ₹ {grandTotal}
            </span>
          </h4>

          <div className="mt-3 d-flex justify-content-end gap-3">
            <button className="btn btn-success px-4">
              Proceed to Checkout
            </button>

            <button
              className="btn btn-outline-secondary px-4"
              onClick={() => navigate(-1)}
            >
              Continue Shopping
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CartPage;
