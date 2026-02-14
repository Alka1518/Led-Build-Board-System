import React from "react";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div
      className="container"
      style={{ marginTop: "120px", marginBottom: "120px" }}
    >
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow border-0">
            <div className="card-body p-4">

              <h3 className="text-center fw-bold mb-4">
                Create Your Account
              </h3>

              {/* NAME */}
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                />
              </div>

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
                  placeholder="Create password"
                />
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm password"
                />
              </div>

              {/* BUTTON */}
              <button className="btn btn-warning w-100 fw-semibold mt-2">
                Register
              </button>

              {/* LOGIN LINK */}
              <p className="text-center mt-3 mb-0">
                Already have an account?{" "}
                <Link to="/login" className="text-warning fw-semibold">
                  Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;
