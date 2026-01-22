import { useEffect, useState } from "react";
import {
  useGetUserQuery,
  useUpdateUserMutation,
} from "../slices/usersApiSlice";

import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

function UpdateUserScreen() {
  const { id: userId } = useParams();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isAdmin, setIsAdmin] = useState("");

  const { data: user, isLoading } = useGetUserQuery(userId);
  const [updateUser] = useUpdateUserMutation();

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName);
      setLastName(user.lastName);
      setEmail(user.email);
      setIsAdmin(user.isAdmin);
    }
  }, [user]);

  const updateUserHandler = async (e) => {
    e.preventDefault();
    try {
      await updateUser({
        userId,
        firstName,
        lastName,
        email,
        isAdmin,
      }).unwrap();
      toast.success("User Update Successfully!");
      navigate("/admin/userList");
    } catch (err) {
      console.log(err.message);
      toast.error("Something Wrong!");
    }
  };

  return (
    <div className="container py-5 min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow-sm border-0 w-100" style={{ maxWidth: 480 }}>
        <div className="card-body p-5">
          <h2 className="fw-bold mb-4 text-center" style={{ letterSpacing: '-1px' }}>Update User</h2>
          <form>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">First Name</label>
              <input
                type="text"
                name="firstName"
                id="first-name"
                placeholder="Enter New First Name"
                className="form-control"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">Last Name</label>
              <input
                type="text"
                name="lastName"
                id="last-name"
                placeholder="Enter New Last Name"
                className="form-control"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">Email Address</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter New Email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                id="isAdmin"
                checked={!!isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
              />
              <label className="form-check-label text-secondary" htmlFor="isAdmin">
                Is Admin
              </label>
            </div>
            <button
              type="button"
              className="btn btn-dark w-100 fw-semibold py-2"
              onClick={updateUserHandler}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              ) : (
                'Update Information'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UpdateUserScreen;
