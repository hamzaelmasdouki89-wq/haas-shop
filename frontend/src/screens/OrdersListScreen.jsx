import { useGetAllOrdersQuery } from "../slices/orderApiSlice";
import { useNavigate } from "react-router-dom";

function OrdersListScreen() {
  const { data: orders, isLoading, error } = useGetAllOrdersQuery();
  const navigate = useNavigate();
  return (
    <div className="container py-5 min-vh-100">
      <div className="mb-4">
        <h2 className="fw-bold mb-3" style={{ letterSpacing: '-1px' }}>Orders</h2>
      </div>
      {isLoading ? (
        <div className="spinner-border d-flex my-5 mx-auto text-primary" role="status">
          <span className="visually-hidden"></span>
        </div>
      ) : error ? (
        <div className="card bg-danger mt-4 d-flex align-items-center justify-content-center border-0 shadow-sm">
          <div className="card-body">
            <div className="card-text text-light">
              {error?.data?.message || error?.error}
            </div>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Paid</th>
                    <th>Delivered</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td className="text-secondary small">{order._id}</td>
                      <td className="text-secondary small">{order.user && `${order.user.firstName} ${order.user.lastName}`}</td>
                      <td className="text-secondary small">{order.createdAt.substring(0, 10)}</td>
                      <td className="text-secondary small">${order.totalPrice.toFixed(2)}</td>
                      <td>
                        {order.isPaid ? (
                          <span className="badge bg-success">
                            {order.paidAt.substring(0, 10)}
                          </span>
                        ) : (
                          <span className="badge bg-danger">X</span>
                        )}
                      </td>
                      <td>
                        {order.isDelivered ? (
                          <span className="badge bg-success">
                            {order.deliveredAt.substring(0, 10)}
                          </span>
                        ) : (
                          <span className="badge bg-danger">X</span>
                        )}
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => navigate(`/order/${order._id}`)}
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrdersListScreen;
