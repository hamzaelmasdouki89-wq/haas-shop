import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useUpdateProfileMutation } from "../slices/usersApiSlice";
import { toast } from "react-toastify";
import { setCredentials } from "../slices/authSlice";

function ProfileScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  useEffect(() => {
    if (userInfo) {
      setFirstName(userInfo.firstName);
      setLastName(userInfo.lastName);
      setEmail(userInfo.email);
    }
  }, [userInfo, userInfo.firstName, userInfo.lastName, userInfo.email]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Password Do Not Match!");
    } else {
      try {
        const res = await updateProfile({
          _id: userInfo._id,
          firstName,
          lastName,
          email,
        }).unwrap();
        dispatch(setCredentials(res));
        toast.success("Info Update Successfully");
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };
  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="w-100" style={{ maxWidth: 420 }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-2" style={{letterSpacing:'-1px'}}>Your Profile</h2>
          <p className="text-secondary mb-0" style={{fontSize:'1.1rem'}}>Update your details below</p>
        </div>
        <div className="card shadow-sm border-0 p-4">
          <form>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="profile-first">First Name</label>
              <input
                id="profile-first"
                type="text"
                className="form-control"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="profile-last">Last Name</label>
              <input
                id="profile-last"
                type="text"
                className="form-control"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="profile-email">Email address</label>
              <input
                id="profile-email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="profile-password">Password</label>
              <input
                id="profile-password"
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank to keep current password"
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="profile-confirm">Confirm Password</label>
              <input
                id="profile-confirm"
                type="password"
                className="form-control"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Leave blank to keep current password"
              />
            </div>
            <button
              type="button"
              className="btn btn-dark w-100 fw-semibold py-2 mb-2"
              onClick={submitHandler}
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

export default ProfileScreen;
