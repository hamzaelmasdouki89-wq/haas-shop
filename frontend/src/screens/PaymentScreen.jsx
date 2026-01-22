import { useEffect, useState } from "react";
import CheckoutSteps from "../components/CheckoutSteps";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { savePaymentMethod } from "../slices/cartSlice";

function PaymentScreen() {
  const [paymentMethod, setPaymentMethod] = useState("PayPal");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  useEffect(() => {
    if (!shippingAddress) {
      navigate("/shipping");
    }
  }, [shippingAddress, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate("/placeorder");
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="w-100" style={{ maxWidth: 420 }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-2" style={{ letterSpacing: '-1px' }}>Payment Method</h2>
          <p className="text-secondary mb-0" style={{ fontSize: '1.1rem' }}>Choose how you'd like to pay</p>
        </div>
        <div className="mb-3">
          <CheckoutSteps step1 step2 step3 />
        </div>
        <div className="card shadow-sm border-0 p-4">
          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold">Select Method</label>
              <div className="form-check mb-2">
                <input
                  className="form-check-input"
                  type="radio"
                  name="paymentMethod"
                  id="PayPal"
                  value="PayPal"
                  checked={paymentMethod === "PayPal"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  required
                />
                <label className="form-check-label" htmlFor="PayPal">
                  PayPal or Credit Card
                </label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="paymentMethod"
                  id="Stripe"
                  value="Stripe"
                  checked={paymentMethod === "Stripe"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <label className="form-check-label" htmlFor="Stripe">
                  Stripe
                </label>
              </div>
            </div>
            <button className="btn btn-dark w-100 fw-semibold py-2" type="submit">
              Continue &rarr;
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PaymentScreen;
