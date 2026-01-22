import { useNavigate } from "react-router-dom";
function CheckoutSteps({ step1, step2, step3, step4 }) {
  const navigate = useNavigate();
  return (
    <nav>
      <div className="nav-item d-flex justify-content-center align-items-center mt-5 gap-5">
        {step1 ? (
          <button
            style={{ cursor: "pointer" }}
            className="btn btn-outline-success text-secondary display-5 fs-5"
            onClick={(e) => {
              e.preventDefault();
              navigate("/login");
            }}>
            Sign In
          </button>
        ) : (
          <button
            className="btn btn-outline-success text-secondary display-5 fs-5"
            disabled>
            Sign In
          </button>
        )}
        {step2 ? (
          <button
            style={{ cursor: "pointer" }}
            className="btn btn-outline-success text-secondary display-5 fs-5"
            onClick={(e) => {
              e.preventDefault();
              navigate("/shipping");
            }}>
            Shipping
          </button>
        ) : (
          <button
            className="btn btn-outline-success text-secondary display-5 fs-5"
            disabled>
            Shipping
          </button>
        )}
        {step3 ? (
          <button
            style={{ cursor: "pointer" }}
            className="btn btn-outline-success text-secondary display-5 fs-5"
            onClick={(e) => {
              e.preventDefault();
              navigate("/login");
            }}>
            Payment
          </button>
        ) : (
          <button
            className="btn btn-outline-success text-secondary display-5 fs-5"
            disabled>
            Payment
          </button>
        )}
        {step4 ? (
          <button
            style={{ cursor: "pointer" }}
            className="btn btn-outline-success text-secondary display-5 fs-5"
            onClick={(e) => {
              e.preventDefault();
              navigate("/login");
            }}>
            Place Order
          </button>
        ) : (
          <button
            className="btn btn-outline-success text-secondary display-5 fs-5"
            disabled>
            Place Order
          </button>
        )}
      </div>
    </nav>
  );
}

export default CheckoutSteps;
