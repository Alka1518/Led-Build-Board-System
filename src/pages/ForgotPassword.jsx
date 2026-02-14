import React from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  return (
    <div
      className="container"
      style={{ marginTop: "120px", marginBottom: "120px" }}
    >
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow border-0">
            <div className="card-body p-4">

              <h3 className="text-center fw-bold mb-2">
                Forgot Password
              </h3>

              <p className="text-center text-muted mb-4">
                Enter your registered email to reset your password
              </p>

              {/* EMAIL */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              {/* BUTTON */}
              <button className="btn btn-warning w-100 fw-semibold">
                Send Reset Link
              </button>

              {/* BACK TO LOGIN */}
              <p className="text-center mt-3 mb-0">
                Remember your password?{" "}
                <Link to="/login" className="text-warning fw-semibold">
                  Back to Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
