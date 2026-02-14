import AdminSidebar from "./AdminSidebar";

function AdminDashboard() {
  return (
    <div className="d-flex bg-light">

      <AdminSidebar />

      <div className="flex-grow-1 p-4">

        <h3 className="mb-4">Manage Users</h3>

        {/* Cards */}
        <div className="row g-4 mb-4">

          <div className="col-md-3">
            <div className="card text-white shadow rounded-4"
              style={{ background: "linear-gradient(45deg, #667eea, #764ba2)" }}>
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h6>ORDER PENDING</h6>
                  <h3>2</h3>
                </div>
                <i className="bi bi-clock fs-2 opacity-50"></i>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-white shadow rounded-4"
              style={{ background: "linear-gradient(45deg, #ff6a6a, #ff3d3d)" }}>
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h6>ORDER CANCEL</h6>
                  <h3>0</h3>
                </div>
                <i className="bi bi-x-circle fs-2 opacity-50"></i>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-white shadow rounded-4"
              style={{ background: "linear-gradient(45deg, #36d1dc, #5b86e5)" }}>
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h6>ORDER PROCESS</h6>
                  <h3>5</h3>
                </div>
                <i className="bi bi-arrow-repeat fs-2 opacity-50"></i>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-white shadow rounded-4"
              style={{ background: "linear-gradient(45deg, #56ab2f, #a8e063)" }}>
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h6>TODAY INCOME</h6>
                  <h3>₹9,568</h3>
                </div>
                <i className="bi bi-wallet2 fs-2 opacity-50"></i>
              </div>
            </div>
          </div>

        </div>

        {/* Table */}
        <div className="card shadow rounded-4">
          <div className="card-header d-flex justify-content-between align-items-center bg-white">
            <h6 className="mb-0">Manage Users</h6>
            <button className="btn btn-warning btn-sm">
              <i className="bi bi-plus-circle me-1"></i>
              Add User
            </button>
          </div>

          <div className="card-body p-0">
            <table className="table table-hover mb-0">
              <thead className="table-warning">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Rahul</td>
                  <td>rahul@gmail.com</td>
                  <td>
                    <span className="badge bg-success">
                      User
                    </span>
                  </td>
                  <td>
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
  );
}

export default AdminDashboard;
