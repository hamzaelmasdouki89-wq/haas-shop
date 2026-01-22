import { useEffect, useState } from "react";
import { useRegisterUserMutation } from "../slices/usersApiSlice";
import { toast } from "react-toastify";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../slices/authSlice";

function RegisterScreen() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conPassword, setConPassword] = useState("");
  const [registerUser, { isLoading }] = useRegisterUserMutation();
  const { userInfo } = useSelector((state) => state.auth);
  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get("redirect") || "/";

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, redirect, navigate]);

  const registerHandler = async (e) => {
    e.preventDefault();
    if (password !== conPassword) {
      toast.error(
        <p className="m-auto lead fs-6 lead text-secondary ">
          password do not match
        </p>
      );
      return;
    } else {
      try {
        const res = await registerUser({
          firstName,
          lastName,
          email,
          password,
        }).unwrap();
        dispatch(setCredentials({ ...res }));
        navigate(redirect);
        toast.success(
          <p className="m-auto text-capitalize lead fs-6 lead text-secondary ">
            welcome to haas shop
          </p>
        );
      } catch (err) {
        toast.error(
          <p className="m-auto text-capitalize lead fs-6 lead text-secondary ">
            invalid information
          </p>
        );
      }
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="w-100" style={{ maxWidth: 400 }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-2" style={{letterSpacing:'-1px'}}>Create Your Account</h2>
          <p className="text-secondary mb-0" style={{fontSize:'1.1rem'}}>Join Haas Shop for a better experience</p>
        </div>
        <div className="card shadow-sm border-0 p-4">
          <form onSubmit={registerHandler}>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="register-first">First Name</label>
              <input
                id="register-first"
                type="text"
                className="form-control"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="register-last">Last Name</label>
              <input
                id="register-last"
                type="text"
                className="form-control"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="register-conpassword">Confirm Password</label>
              <input
                id="register-conpassword"
                type="password"
                className="form-control"
                value={conPassword}
                onChange={(e) => setConPassword(e.target.value)}
                required
              />
            </div>
            <button
              className="btn btn-dark w-100 fw-semibold py-2 mb-2"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              ) : (
                'Create Account'
              )}
            </button>
          </form>
        </div>
        <div className="text-center mt-4">
          <span className="text-secondary">Already have an account?</span> <Link to={redirect ? `/login?redirect=${redirect}` : "/login"} className="fw-semibold">Sign In</Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterScreen;
