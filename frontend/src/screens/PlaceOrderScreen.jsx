import { useDispatch, useSelector } from "react-redux";
import { useCreateOrderMutation } from "../slices/orderApiSlice";
import { clearCartItems } from "../slices/cartSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CheckouSteps from "../components/CheckoutSteps";

function PlaceOrderScreen() {
  const cart = useSelector((state) => state.cart);
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const itemsPriceF = Math.floor(Number(cart.itemsPrice || 0));
  const shippingPriceF = Math.floor(Number(cart.shippingPrice || 0));
  const taxPriceF = Math.floor(Number(cart.taxPrice || 0));
  const totalPriceF = Math.floor(Number(cart.totalPrice || 0));

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: itemsPriceF,
        shippingPrice: shippingPriceF,
        taxPrice: taxPriceF,
        totalPrice: totalPriceF,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
    } catch (error) {
      toast.error(error);
    }
  };
  return (
    <div className="container my-5">
      <div className="mb-4">
        <CheckouSteps step1 step2 step3 step4 />
      </div>
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm mb-4 p-4">
            <h3 className="fw-bold mb-3">Shipping</h3>
            <p className="mb-0 text-secondary">
              <strong>Address:</strong><br/>
              {cart.shippingAddress.address}, {cart.shippingAddress.city}, {cart.shippingAddress.country}, {cart.shippingAddress.postal}
            </p>
          </div>
          <div className="card border-0 shadow-sm mb-4 p-4">
            <h3 className="fw-bold mb-3">Payment Method</h3>
            <span className="text-secondary"><strong>Method:</strong> {cart.paymentMethod}</span>
          </div>
          <div className="card border-0 shadow-sm mb-4 p-4">
            <h3 className="fw-bold mb-3">Order Items</h3>
            {cart.cartItems.length === 0 ? (
              <p className="text-secondary">Your cart is empty</p>
            ) : (
              <ul className="list-group list-group-flush">
                {cart.cartItems.map((item, index) => (
                  <li key={index} className="list-group-item d-flex align-items-center justify-content-between px-0">
                    <div className="d-flex align-items-center">
                      <img src={item.image} alt={item.name} style={{ width: "48px", height: "48px", objectFit: "cover" }} className="me-3 rounded" />
                      <a href={`/product/${item.product}`} className="text-dark fw-semibold text-decoration-none">
                        {item.name}
                      </a>
                    </div>
                    <span className="text-secondary small">
                      {item.qty} x ${item.price} = ${Math.floor(item.qty * item.price)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm p-4">
            <h3 className="fw-bold mb-3">Order Summary</h3>
            <ul className="list-group list-group-flush mb-3">
              <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                <span>Items</span>
                <span>${itemsPriceF}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                <span>Shipping</span>
                <span>${shippingPriceF}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                <span>Tax</span>
                <span>${taxPriceF}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center fw-bold px-0">
                <span>Total</span>
                <span>${totalPriceF}</span>
              </li>
            </ul>
            <button
              className="btn btn-dark w-100 fw-semibold py-2 mb-2"
              type="button"
              onClick={placeOrderHandler}
              disabled={cart.cartItems.length === 0 || isLoading}
            >
              Place Order
            </button>
            {isLoading && (
              <div className="spinner-border spinner-border-sm mt-2" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlaceOrderScreen;
