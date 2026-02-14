import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

function AdminUsers() {
  return (
    <div className="d-flex bg-light">

      <AdminSidebar />

      <div className="flex-grow-1">

        <AdminNavbar />

        <div className="container-fluid p-4">

          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-primary text-white rounded-top-4 d-flex justify-content-between align-items-center">
              <h6 className="mb-0">
                <i className="bi bi-people-fill me-2"></i>
                Manage Users
              </h6>

              <button className="btn btn-light btn-sm">
                <i className="bi bi-plus-circle me-1"></i>
                Add User
              </button>
            </div>

            <div className="card-body">

              <div className="table-responsive">
                <table className="table table-hover align-middle">

                  <thead className="table-light">
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th className="text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td className="fw-semibold">Rahul</td>
                      <td>rahul@gmail.com</td>
                      <td>
                        <span className="badge bg-success">
                          User
                        </span>
                      </td>
                      <td className="text-center">
                        <button className="btn btn-sm btn-warning me-2">
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-danger">
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>

                </table>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AdminUsers;
