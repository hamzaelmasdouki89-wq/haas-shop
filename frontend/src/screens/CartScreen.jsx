import { FaTrash } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addToCart, deleteFromCart } from "../slices/cartSlice";

function CartScreen() {
  const { cartItems } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };
  const deleteFromCartHandler = (id) => {
    dispatch(deleteFromCart(id));
  };

  return (
    <div className="container py-5 min-vh-100">
      {cartItems.length === 0 ? (
        <div className="d-flex flex-column align-items-center justify-content-center h-100">
          <div className="alert alert-light text-center w-100" role="alert">
            <span className="lead">Your cart is empty. </span>
            <Link to="/" className="btn btn-link p-0 align-baseline ms-2">
              &larr; Shop Now
            </Link>
          </div>
        </div>
      ) : (
        <div className="row gy-4">
          <div className="col-lg-8">
            <h2 className="fw-bold mb-4">Shopping Cart</h2>
            <ul className="list-group list-group-flush">
              {cartItems.map((item) => (
                <li className="list-group-item px-0 py-3 border-0 border-bottom" key={item._id}>
                  <div className="row align-items-center">
                    <div className="col-3 col-md-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded shadow-sm"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(`/${item._id}`)}
                      />
                    </div>
                    <div className="col-6 col-md-4">
                      <span
                        className="fw-semibold text-dark text-decoration-none"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(`/${item._id}`)}
                      >
                        {item.name}
                      </span>
                    </div>
                    <div className="col-3 col-md-2 text-end">
                      <span className="fw-semibold">${item.price}</span>
                    </div>
                    <div className="col-6 col-md-2 mt-2 mt-md-0">
                      <input
                        type="number"
                        className="form-control form-control-sm text-center"
                        value={item.qty}
                        min={1}
                        style={{ maxWidth: '70px', margin: '0 auto' }}
                        onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                      />
                    </div>
                    <div className="col-6 col-md-2 text-end mt-2 mt-md-0">
                      <button
                        className="btn btn-outline-danger btn-sm"
                        title="Remove"
                        onClick={() => deleteFromCartHandler(item._id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <button
              className="btn btn-link mt-4 px-0"
              onClick={() => navigate('/')}
            >
              &larr; Continue Shopping
            </button>
          </div>
          <div className="col-lg-4">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title mb-3">Order Summary</h5>
                <ul className="list-group list-group-flush mb-3">
                  <li className="list-group-item d-flex justify-content-between align-items-center px-0 border-0">
                    <span className="text-secondary">Items</span>
                    <span>{cartItems.reduce((acc, item) => acc + item.qty, 0)}</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center px-0 border-0">
                    <span className="text-secondary">Total</span>
                    <span className="fw-bold">${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                  </li>
                </ul>
                <button
                  className="btn btn-dark w-100"
                  disabled={cartItems.length === 0}
                  onClick={() => navigate('/shipping')}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartScreen;
