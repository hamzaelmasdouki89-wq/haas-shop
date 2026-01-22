import { FaCheck, FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import {
  useDeleteUserMutation,
  useGetUsersQuery,
} from "../slices/usersApiSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function UsersListScreen() {
  const { data: users, isLoading, error } = useGetUsersQuery();
  
  const navigate = useNavigate();
  const [deleteUser] = useDeleteUserMutation();
  const deleteUserHandler = async (id) => {
    if (window.confirm("Are You Sure?")) {
      try {
        await deleteUser(id);
        toast.success("User Deleted Successfully!");
      } catch (err) {
        toast.error("Something Wrong!");
      }
    }
  };

  return (
    <div className="container py-5 min-vh-100">
      <div className="mb-4">
        <h2 className="fw-bold mb-3" style={{ letterSpacing: '-1px' }}>Users</h2>
      </div>
      {isLoading ? (
        <div className="spinner-border d-flex my-5 mx-auto text-primary" role="status">
          <span className="visually-hidden"></span>
        </div>
      ) : error ? (
        <div className="card bg-danger mt-4 d-flex align-items-center justify-content-center border-0 shadow-sm">
          <div className="card-body">
            <div className="card-text text-light">
              {error?.data?.message || error?.error}
            </div>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>User ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Is Admin</th>
                    <th>Update</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td className="text-secondary small">{user._id}</td>
                      <td className="text-secondary small">{user.firstName}</td>
                      <td className="text-secondary small">{user.lastName}</td>
                      <td className="text-secondary small">{user.email}</td>
                      <td>
                        {user.isAdmin ? (
                          <FaCheck style={{ color: "#198754" }} />
                        ) : (
                          <FaCheck style={{ color: "#dc3545" }} />
                        )}
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => navigate(`/admin/${user._id}/updateUser`)}>
                          <FaEdit />
                        </button>
                      </td>
                      <td>
                        {!user.isAdmin && (
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => deleteUserHandler(user._id)}>
                            <MdDeleteForever />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersListScreen;
