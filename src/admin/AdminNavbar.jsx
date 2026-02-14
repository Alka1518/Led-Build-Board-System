function AdminNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      <div className="container-fluid">
        <h5 className="fw-bold mb-0">Manage Users</h5>

        <div className="d-flex align-items-center">
          <span className="me-3 fw-semibold">
            <i className="bi bi-person-circle me-1"></i> Admin
          </span>
          
        </div>
      </div>
    </nav>
  );
}

export default AdminNavbar;
