import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [toast, setToast] = useState("");

  // ✅ Load Wishlist
  useEffect(() => {
    const storedWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWishlistItems(storedWishlist);
  }, []);

  // ✅ Remove Item with Toast
  const removeFromWishlist = (id) => {
    const updatedItems = wishlistItems.filter(
      (item) => item.id !== id
    );
    setWishlistItems(updatedItems);
    localStorage.setItem("wishlist", JSON.stringify(updatedItems));

    setToast("Item removed from wishlist ❌");
    setTimeout(() => setToast(""), 2000);
  };

  // ✅ Clear Wishlist
  const clearWishlist = () => {
    setWishlistItems([]);
    localStorage.removeItem("wishlist");
  };

  // ✅ Total Price
  const totalPrice = wishlistItems.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  return (
    <div
      className="container py-5"
      style={{ marginTop: "90px", minHeight: "90vh" }}
    >
      {/* Toast */}
      {toast && (
        <div
          className="alert alert-danger position-fixed top-0 end-0 m-4 shadow"
          style={{ zIndex: 999 }}
        >
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-dark">
          ❤️ My Wishlist ({wishlistItems.length})
        </h2>
      </div>

      {/* Empty State */}
      {wishlistItems.length === 0 ? (
        <div className="text-center mt-5">
          <h1 style={{ fontSize: "70px" }}>💔</h1>
          <h4 className="text-muted">
            Your wishlist is empty
          </h4>
          <p className="text-secondary">
            Add products to see them here
          </p>
        </div>
      ) : (
        <>
          <div className="row">
            {wishlistItems.map((item) => (
              <div
                className="col-md-4 mb-4"
                key={item.id}
              >
                <div
                  className="card border-0 shadow-lg h-100 text-center"
                  style={{
                    borderRadius: "20px",
                    transition: "0.4s",
                  }}
                >
                  <div
                    style={{
                      overflow: "hidden",
                      borderTopLeftRadius: "20px",
                      borderTopRightRadius: "20px",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid p-3"
                      style={{
                        height: "220px",
                        objectFit: "contain",
                        transition: "0.4s",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.transform =
                          "scale(1.1)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.transform =
                          "scale(1)")
                      }
                    />
                  </div>

                  <div className="card-body">
                    <h5 className="fw-bold">
                      {item.title}
                    </h5>

                    <h6 className="text-success fw-bold">
                      ₹ {item.price}
                    </h6>

                    <div className="d-flex justify-content-center gap-2 mt-3">
                      {/* ✅ Linked to Cart Page */}
                      <Link
                        to="/cart"
                        className="btn btn-success btn-sm px-3"
                      >
                        Add to Cart 🛒
                      </Link>

                      <button
                        className="btn btn-outline-danger btn-sm px-3"
                        onClick={() =>
                          removeFromWishlist(item.id)
                        }
                      >
                        Remove ❌
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="text-end mt-4">
            <h5 className="fw-bold">
              Total Price:{" "}
              <span className="text-success">
                ₹ {totalPrice}
              </span>
            </h5>

            <button
              className="btn btn-danger mt-2"
              onClick={clearWishlist}
            >
              Clear Wishlist 🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Wishlist;
