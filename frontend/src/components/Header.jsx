import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { logoutCall } from "../slices/authSlice";
import { useLogOutMutation } from "../slices/usersApiSlice";
import SearchBox from "./SearchBox";
import { IoCartOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems) || [];
  const userInfo = useSelector((state) => state.auth.userInfo);
  const [showDropdown, setShowDropdown] = useState(false);
  const [logOut] = useLogOutMutation();

  const logoutHandler = async () => {
    setShowDropdown(false);
    try {
      await logOut().unwrap();
    } catch (e) {}
    dispatch(logoutCall());
    navigate("/login");
  };

  return (
    <header
      className="sticky-top bg-white border-bottom"
      style={{ boxShadow: "none" }}>
      <nav
        className="navbar navbar-expand-lg navbar-light bg-white py-0"
        role="navigation"
        aria-label="Main navigation">
        <div
          className="container px-4 d-flex align-items-center justify-content-between flex-wrap"
          style={{ minHeight: "58px" }}>
          <a
            href="/"
            className="navbar-brand m-0 p-0 d-flex align-items-center flex-shrink-0"
            style={{ fontStyle: "italic" }}
            aria-label="Homepage">
            <span className="fw-semibold fs-4 lh-1">Torat-Bladi</span>
          </a>
          <div className="flex-grow-1 d-none d-lg-flex justify-content-center align-items-center px-3">
            <div style={{ maxWidth: 400, width: "100%" }}>
              <SearchBox />
            </div>
          </div>
          <ul className="navbar-nav mb-0 align-items-center gap-3 flex-row ms-auto flex-shrink-0">
            <li className="nav-item position-relative">
              <Link
                className="nav-link px-2 d-flex align-items-center gap-1"
                to="/cart"
                aria-label="Cart">
                <IoCartOutline />
                Cart
                {cartItems.length > 0 && (
                  <span
                    className="ms-1 badge rounded-pill bg-dark"
                    style={{ fontSize: "0.65rem", minWidth: 18 }}>
                    {cartItems.length}
                  </span>
                )}
              </Link>
            </li>
            <li className="nav-item dropdown">
              {userInfo ? (
                <>
                  <button
                    className="btn nav-link dropdown-toggle p-0 border-0 bg-transparent d-flex align-items-center"
                    id="userDropdown"
                    data-bs-toggle="dropdown"
                    aria-expanded={showDropdown ? "true" : "false"}
                    aria-label="User menu"
                    onClick={() => setShowDropdown(!showDropdown)}>
                    <span
                      className="me-2 text-truncate d-flex align-items-center gap-1"
                      style={{ maxWidth: 90 }}>
                      <CiUser />
                      {userInfo.firstName || userInfo.name}
                    </span>
                    <i
                      className="bi bi-person-circle"
                      style={{ fontSize: "1.35rem" }}></i>
                  </button>
                  <ul
                    className={`dropdown-menu dropdown-menu-end mt-2 ${
                      showDropdown ? "show" : ""
                    }`}
                    aria-labelledby="userDropdown">
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/profile"
                        onClick={() => setShowDropdown(false)}>
                        Profile
                      </Link>
                    </li>
                    {userInfo.isAdmin && (
                      <li>
                        <Link
                          className="dropdown-item"
                          to="/admin/dashboard"
                          onClick={() => setShowDropdown(false)}>
                          Admin Dashboard
                        </Link>
                      </li>
                    )}
                    {userInfo.isAdmin && (
                      <li>
                        <Link
                          className="dropdown-item"
                          to="/admin/userList"
                          onClick={() => setShowDropdown(false)}>
                          Manage Users
                        </Link>
                      </li>
                    )}
                    {userInfo.isAdmin && (
                      <li>
                        <Link
                          className="dropdown-item"
                          to="/admin/productList"
                          onClick={() => setShowDropdown(false)}>
                          Manage Products
                        </Link>
                      </li>
                    )}
                    {userInfo.isAdmin && (
                      <li>
                        <Link
                          className="dropdown-item"
                          to="/admin/orderlist"
                          onClick={() => setShowDropdown(false)}>
                          Orders List
                        </Link>
                      </li>
                    )}
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={logoutHandler}>
                        Logout
                      </button>
                    </li>
                  </ul>
                </>
              ) : (
                <Link
                  className="nav-link px-2 d-flex align-items-center"
                  to="/login"
                  aria-label="Sign in">
                  <i
                    className="bi bi-person-circle"
                    style={{ fontSize: "1.35rem" }}></i>
                </Link>
              )}
            </li>
          </ul>
          <div className="w-100 d-lg-none mt-2">
            <SearchBox />
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
