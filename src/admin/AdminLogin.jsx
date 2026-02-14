import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

function ManageUsers() {
  return (
    <div className="d-flex">

      <AdminSidebar />

      <div className="flex-grow-1">
        <AdminNavbar />

        <div className="container mt-4">
          <h3>Manage Users</h3>

          <table className="table table-bordered shadow">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Rahul</td>
                <td>rahul@gmail.com</td>
                <td>User</td>
              </tr>
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageUsers;
