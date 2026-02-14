import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div
      className="container"
      style={{ marginTop: "120px", marginBottom: "120px" }}   // ✅ footer gap
    >
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow border-0">
            <div className="card-body p-4">

              <h3 className="text-center fw-bold mb-4">
                Login to Your Account
              </h3>

              {/* EMAIL */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              {/* PASSWORD */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                />
              </div>

              {/* BUTTON */}
              <button className="btn btn-warning w-100 fw-semibold mt-2 login-btn">
                Login
              </button>

              {/* REGISTER + FORGOT */}
              <div className="d-flex justify-content-between mt-3">
                <p className="mb-0">
                  Don’t have an account?{" "}
                  <Link to="/register" className="text-warning fw-semibold">
                    Register
                  </Link>
                </p>

                <Link
                  to="/forgot-password"
                  className="text-warning fw-semibold text-decoration-none"
                >
                  Forgot Password?
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
