import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { saveShippingAddress } from "../slices/cartSlice";
import CheckoutSteps from "../components/CheckoutSteps";

function ShippingScreen() {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;
  const [address, setAddress] = useState(shippingAddress?.address || "");
  const [country, setCountry] = useState(shippingAddress?.country || "");
  const [city, setCity] = useState(shippingAddress?.city || "");
  const [postal, setPostal] = useState(shippingAddress?.postal || "");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, country, city, postal }));
    navigate("/payment");
  };
  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="w-100" style={{ maxWidth: 420 }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-2" style={{letterSpacing:'-1px'}}>Shipping Address</h2>
          <p className="text-secondary mb-0" style={{fontSize:'1.1rem'}}>Where should we send your order?</p>
        </div>
        <div className="mb-3">
          <CheckoutSteps step1 step2 />
        </div>
        <div className="card shadow-sm border-0 p-4">
          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="shipping-address">Address</label>
              <input
                id="shipping-address"
                type="text"
                className="form-control"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="shipping-country">Country</label>
              <input
                id="shipping-country"
                type="text"
                className="form-control"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="shipping-city">City</label>
              <input
                id="shipping-city"
                type="text"
                className="form-control"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold" htmlFor="shipping-postal">Postal Code</label>
              <input
                id="shipping-postal"
                type="text"
                className="form-control"
                value={postal}
                onChange={(e) => setPostal(e.target.value)}
                required
              />
            </div>
            <button className="btn btn-dark w-100 fw-semibold py-2" type="submit">
              Next &rarr;
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ShippingScreen;
