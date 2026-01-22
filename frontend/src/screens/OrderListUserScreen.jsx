import { useNavigate } from "react-router-dom";
import { useGetMyOrdersQuery } from "../slices/orderApiSlice";

function OrderListUserScreen() {
  const navigate = useNavigate();
  const { data: orders, isLoading: loading, error } = useGetMyOrdersQuery();

  return (
    <div style={{ height: "100vh" }} className="container mt-5">
      <div className="col-md-12">
        <h2 className="lead text-secondary fs-3 mt-5">My Orders:</h2>
        {loading ? (
          <div
            className="spinner-border d-flex my-5 mx-auto text-primary"
            role="status">
            <span className="visually-hidden"></span>
          </div>
        ) : error ? (
          <div className="bg-danger">
            <p className="text-light d-flex align-items-center justify-content-center fw-semibold">
              {error?.data?.message || error.error}
            </p>
          </div>
        ) : (
          <table
            className="table table-sm table-bordered mt-5 align-middle"
            style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th className="text-center">Order ID</th>
                <th className="text-center">Date</th>
                <th className="text-center">Total</th>
                <th className="text-center">Paid</th>
                <th className="text-center">Delivered</th>
                <th className="text-center">Details</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(orders) && orders.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-secondary py-4">
                    You have no orders yet.
                  </td>
                </tr>
              )}
              {Array.isArray(orders) && orders.map((order) => (
                <tr key={order._id}>
                  <td
                    className="text-secondary fs-6"
                    style={{ border: "1px solid black" }}>
                    <div
                      className="d-flex
                  align-items-center
                  justify-content-center">
                      {order._id}
                    </div>
                  </td>
                  <td
                    className="text-secondary fs-6"
                    style={{ border: "1px solid black" }}>
                    <div
                      style={{ fontSize: "16px" }}
                      className="d-flex
                  align-items-center
                  justify-content-center">
                      {order.createdAt.substring(0, 10)}
                    </div>
                  </td>
                  <td
                    className="text-secondary fs-6"
                    style={{ border: "1px solid black" }}>
                    <div
                      style={{ fontSize: "16px" }}
                      className="d-flex
                  align-items-center
                  justify-content-center">
                      ${order.totalPrice.toFixed(2)}
                    </div>
                  </td>
                  <td
                    className="text-secondary fs-6"
                    style={{ border: "1px solid black" }}>
                    {order.isPaid ? (
                      <div
                        style={{
                          backgroundColor: "#4ade80",
                        }}
                        className="d-flex align-items-center justify-content-center text-light lead">
                        {order.paidAt.substring(0, 10)}
                      </div>
                    ) : (
                      <div
                        className="d-flex align-items-center justify-content-center lead"
                        style={{
                          backgroundColor: "#f43f5e",
                          color: "#fff",
                          fontWeight: "bold",
                        }}>
                        X
                      </div>
                    )}
                  </td>
                  <td
                    className="text-secondary fs-6"
                    style={{
                      border: "1px solid black",
                    }}>
                    {order.isDelivered ? (
                      <div
                        style={{
                          backgroundColor: "#4ade80",
                        }}
                        className=" d-flex
                      align-items-center
                      justify-content-center
                      text-light
                      lead">
                        {order.deliveredAt.substring(0, 10)}
                      </div>
                    ) : (
                      <div
                        className="d-flex align-items-center justify-content-center lead fw-bold"
                        style={{
                          backgroundColor: "#f43f5e",
                          color: "#fff",
                        }}>
                        X
                      </div>
                    )}
                  </td>
                  <td style={{ border: "1px solid black" }}>
                    <button
                      className="btn btn-outline-secondary m-auto d-flex"
                      style={{ cursor: "pointer" }}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/order/${order._id}`);
                      }}>
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default OrderListUserScreen;
