import { useState } from "react";

function PolySheet() {
  const [thickness, setThickness] = useState(3);
  const [quantity, setQuantity] = useState(1);

  const priceByThickness = {
    3: 500,
    5: 800,
    8: 1200,
  };

  const price = priceByThickness[thickness];
  const totalPrice = price * quantity;

  return (
    <div className="container my-5">
      <div className="card shadow-lg p-4">
        <div className="row g-4 align-items-center">

          {/* IMAGE */}
          <div className="col-md-5 text-center">
            <img
              src="https://images.unsplash.com/photo-1581090700227-1e37b190418e"
              className="img-fluid rounded"
              alt="Poly Sheet"
            />
          </div>

          {/* DETAILS */}
          <div className="col-md-7">
            <h2 className="mb-2">Poly Sheet</h2>
            <p className="text-muted">
              High quality poly sheet used in LED boards & signage work.
            </p>

            {/* THICKNESS */}
            <div className="mb-3">
              <label className="form-label fw-bold">
                Thickness (mm)
              </label>
              <select
                className="form-select"
                value={thickness}
                onChange={(e) => setThickness(Number(e.target.value))}
              >
                <option value={3}>3 mm</option>
                <option value={5}>5 mm</option>
                <option value={8}>8 mm</option>
              </select>
            </div>

            {/* QUANTITY */}
            <div className="mb-3">
              <label className="form-label fw-bold">
                Quantity
              </label>
              <input
                type="number"
                className="form-control"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </div>

            {/* PRICE */}
            <h5 className="mt-3">
              Price: <span className="text-success">₹{price}</span> / sheet
            </h5>

            <h4 className="fw-bold">
              Total: ₹{totalPrice}
            </h4>

            {/* BUTTON */}
            <button className="btn btn-warning btn-lg mt-3 w-100">
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default PolySheet;
