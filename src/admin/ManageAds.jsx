import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

function ManageAds() {
  return (
    <div className="d-flex">

      <AdminSidebar />

      <div className="flex-grow-1">
        <AdminNavbar />

        <div className="container mt-4">
          <h3>Manage Ads</h3>

          <button className="btn btn-success mb-3">
            Add New Ad
          </button>

          <table className="table table-bordered shadow">
            <thead className="table-dark">
              <tr>
                <th>Title</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Festival Sale</td>
                <td>7 Days</td>
                <td>Active</td>
                <td>
                  <button className="btn btn-danger btn-sm">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageAds;
