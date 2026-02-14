import { Link, useLocation } from "react-router-dom";
import profile from "../assets/alka.jpeg";

function AdminSidebar() {
  const location = useLocation();

  const linkClass = (path) =>
    `nav-link fw-semibold mb-2 ${
      location.pathname === path
        ? "bg-primary text-white"
        : "text-dark"
    }`;

  return (
    <div
      className="d-flex flex-column p-3"
      style={{ width: "250px", minHeight: "100vh", backgroundColor: "#ffc107" }}
    >
      {/* Profile */}
      <div className="text-center mb-4">
        <img
          src={profile}
          alt="Alka"
          className="rounded-circle mb-2"
          width="80"
          height="80"
        />
        <h6 className="mb-0">Alka</h6>
        <small>Administrator</small>
      </div>

      {/* Menu */}
      <ul className="nav nav-pills flex-column">

        <li className="nav-item">
          <Link to="/admin" className={linkClass("/admin")}>
            Dashboard
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/admin/orders" className="nav-link text-dark fw-semibold mb-2">
            Orders
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/admin/products" className="nav-link text-dark fw-semibold mb-2">
            Products
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/admin/users" className="nav-link text-dark fw-semibold mb-2">
            Users
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/admin/analytics" className="nav-link text-dark fw-semibold mb-2">
            Analytics
          </Link>
        </li>

      </ul>

      {/* Logout */}
      <div className="mt-auto">
        <button className="btn btn-outline-dark w-100">
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminSidebar;
