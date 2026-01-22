import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthUserMutation } from "../slices/usersApiSlice";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../slices/authSlice";
import { toast } from "react-toastify";

function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [authUser, { isLoading }] = useAuthUserMutation();
  const { userInfo } = useSelector((state) => state.auth);
  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get("redirect") || "/";
  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, redirect, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await authUser({ email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      navigate(redirect);
      toast.success(
        <p className="m-auto text-capitalize lead fs-6 lead text-secondary ">
          login successfully
        </p>
      );
    } catch (err) {
      toast.error(
        <p className="m-auto text-capitalize lead fs-6 lead text-secondary ">
          invalid email or password
        </p>
      );
    }
  };
  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="w-100" style={{ maxWidth: 400 }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-2" style={{letterSpacing:'-1px'}}>Sign In to Your Account</h2>
          <p className="text-secondary mb-0" style={{fontSize:'1.1rem'}}>Welcome back to Haas Shop</p>
        </div>
        <div className="card shadow-sm border-0 p-4">
          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                'Sign In'
              )}
            </button>
          </form>
        </div>
        <div className="text-center mt-4">
          <span className="text-secondary">New to Haas Shop?</span> <Link to={redirect ? `/register?redirect=${redirect}` : "/register"} className="fw-semibold">Create Account</Link>
        </div>
      </div>
    </div>
  );
}

export default LoginScreen;
