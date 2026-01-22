import { useParams } from "react-router-dom";
import {
  useDeliverOrderMutation,
  useGetOrderDetailsQuery,
  useGetPaypalClientIdQuery,
  usePayOrderMutation,
} from "../slices/orderApiSlice";
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { toast } from "react-toastify";
function OrderScreen() {
  const { id: orderId } = useParams();
  const {
    data: order,
    refetch,
    isLoading,
    error,
  } = useGetOrderDetailsQuery(orderId);
  const [deliverOrder, { isLoading: loadingDeliver }] =
    useDeliverOrderMutation();
  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();
  const {
    data: paypal,
    isLoading: loadingPaypal,
    error: errorPaypal,
  } = useGetPaypalClientIdQuery();
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!errorPaypal && !loadingPaypal && paypal.clientId) {
      const loadPaypalScript = async () => {
        paypalDispatch({
          type: "resetOptions",
          value: {
            "client-id": paypal.clientId,
            currency: "USD",
          },
        });
        paypalDispatch({ type: "setLoadingStatus", value: "pending" });
      };
      if (order && !order.isPaid) {
        if (!window.paypal) {
          loadPaypalScript();
        }
      }
    }
  }, [order, paypal, paypalDispatch, loadingPaypal, errorPaypal]);

  function onApprove(data, actions) {
    return actions.order.capture().then(async function (details) {
      try {
        await payOrder({ orderId, details });
        refetch();
        toast.success("Order is paid");
      } catch (err) {
        toast.error(err?.data?.message || err.message);
      }
    });
  }

  const onApproveTest = async () => {
    await payOrder({ orderId, details: { payer: {} } });
    refetch();
    toast.success("Payment Successfully");
  };
  const onError = async (err) => {
    toast.error(err.message);
  };
  function createOrder(data, actions) {
    return actions.order
      .create({
        purchase_units: [
          {
            amount: { value: order.totalPrice.toFixed(2) },
          },
        ],
      })
      .then((orderID) => {
        return orderID;
      });
  }

  const deliverHandler = async () => {
    try {
      await deliverOrder(orderId);
      refetch();
      toast.success("Order Delivered");
    } catch (err) {
      toast.error(err?.data?.message || err.message);
    }
  };

  return isLoading ? (
    <div
      className="spinner-border d-flex my-5 mx-auto text-primary"
      role="status">
      <span className="visually-hidden"></span>
    </div>
  ) : error ? (
    <div className="card bg-danger mt-4 d-flex align-items-center justify-content-center">
      <div className="card-body">
        <div className="card-text text-light">
          {error?.data?.message || error?.error}
        </div>
      </div>
    </div>
  ) : (
    <div className="container my-5 px-2 px-md-4">
      <h2 className="text-center fw-bold mb-5" style={{letterSpacing:'1px',fontSize:'2.1rem',color:'#222'}}>Order #{order._id}</h2>
      <div className="row gy-4 gx-lg-5">
        {/* LEFT: Details */}
        <div className="col-lg-7">
          {/* Shipping */}
          <section className="mb-4 pb-4 border-bottom">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-semibold text-uppercase text-secondary" style={{fontSize:'1.1rem'}}>Shipping</span>
              {order.isDelivered ? (
                <span className="badge bg-success bg-opacity-10 text-success border border-success fw-normal" style={{fontSize:'0.92rem'}}>Delivered {order.deliveredAt.substring(0,10)}</span>
              ) : (
                <span className="badge bg-secondary bg-opacity-10 text-danger border border-danger fw-normal" style={{fontSize:'0.92rem'}}>Not Delivered</span>
              )}
            </div>
            <div className="text-muted" style={{fontSize:'1.05rem'}}>
              <div><strong>Name:</strong> {order.user?.firstName} {order.user?.lastName}</div>
              <div><strong>Email:</strong> {order.user?.email}</div>
              <div><strong>Address:</strong> {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.postal}, {order.shippingAddress?.country}</div>
            </div>
          </section>
          {/* Payment */}
          <section className="mb-4 pb-4 border-bottom">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-semibold text-uppercase text-secondary" style={{fontSize:'1.1rem'}}>Payment</span>
              {order.isPaid ? (
                <span className="badge bg-success bg-opacity-10 text-success border border-success fw-normal" style={{fontSize:'0.92rem'}}>Paid {order.paidAt.substring(0,10)}</span>
              ) : (
                <span className="badge bg-secondary bg-opacity-10 text-danger border border-danger fw-normal" style={{fontSize:'0.92rem'}}>Not Paid</span>
              )}
            </div>
            <div className="text-muted" style={{fontSize:'1.05rem'}}>
              <div><strong>Method:</strong> {order.paymentMethod}</div>
            </div>
          </section>
          {/* Items */}
          <section className="mb-4 pb-2">
            <div className="fw-semibold text-uppercase text-secondary mb-3" style={{fontSize:'1.1rem'}}>Order Items</div>
            {order.orderItems.map(item => (
              <div key={item._id} className="d-flex align-items-center py-3 border-bottom" style={{gap:'18px'}}>
                <img src={item.image} alt={item.name} style={{width:60,height:60,objectFit:'cover',borderRadius:'6px',border:'1px solid #eee'}} />
                <div className="flex-grow-1 text-dark" style={{fontSize:'1.05rem'}}>{item.name}</div>
                <div className="text-secondary" style={{fontSize:'1.05rem'}}>{item.qty} x ${item.price} <span className="mx-2">=</span> <span className="fw-bold text-dark">${(item.qty * item.price).toFixed(2)}</span></div>
              </div>
            ))}
          </section>
        </div>
        {/* RIGHT: Summary */}
        <div className="col-lg-5">
          <div className="p-4 border rounded-3 bg-white shadow-sm" style={{minWidth:280}}>
            <div className="mb-4 pb-2 border-bottom">
              <span className="fw-semibold text-uppercase text-secondary" style={{fontSize:'1.1rem'}}>Order Summary</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-secondary">Items</span>
              <span className="fw-semibold text-dark">${order.itemsPrice.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-secondary">Shipping</span>
              <span className="fw-semibold text-dark">${order.shippingPrice.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-secondary">Tax</span>
              <span className="fw-semibold text-dark">${order.taxPrice.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between border-top pt-3 mt-3 mb-4">
              <span className="text-secondary">Total</span>
              <span className="fw-bold text-dark" style={{fontSize:'1.15rem'}}>${order.totalPrice.toFixed(2)}</span>
            </div>
            {/* Payment Actions */}
            {!order.isPaid && (
              <div className="mb-3">
                {loadingPay && (
                  <div className="spinner-border d-flex my-5 mx-auto text-primary" role="status">
                    <span className="visually-hidden"></span>
                  </div>
                )}
                {isPending ? (
                  <div className="spinner-border d-flex my-5 mx-auto text-primary" role="status">
                    <span className="visually-hidden"></span>
                  </div>
                ) : (
                  <>
                    <button className="btn btn-outline-dark w-100 mb-2" onClick={onApproveTest} style={{fontWeight:500}}>Test Pay Order</button>
                    <div className="mb-2">
                      <PayPalButtons
                        createOrder={createOrder}
                        onApprove={onApprove}
                        onError={onError}
                      />
                    </div>
                  </>
                )}
              </div>
            )}
            {loadingDeliver && (
              <div className="spinner-border d-flex my-5 mx-auto text-primary" role="status">
                <span className="visually-hidden"></span>
              </div>
            )}
            {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
              <div className="mt-3">
                <button className="btn btn-outline-success w-100" style={{fontWeight:500}} onClick={deliverHandler}>
                  Mark as delivered
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderScreen;
