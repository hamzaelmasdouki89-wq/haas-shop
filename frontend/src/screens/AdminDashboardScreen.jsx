import React, { useMemo } from "react";
import { useGetAllOrdersQuery } from "../slices/orderApiSlice";
import { useGetUsersQuery } from "../slices/usersApiSlice";
import { useGetProductsQuery } from "../slices/productApiSlice";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function AdminDashboardScreen() {
  const { data: ordersData, isLoading: ordersLoading, error: ordersError } = useGetAllOrdersQuery();
  const { data: usersData, isLoading: usersLoading, error: usersError } = useGetUsersQuery();
  const { data: productsData, isLoading: productsLoading, error: productsError } = useGetProductsQuery({});

  const totalSales = ordersData?.reduce((sum, o) => sum + (o.totalPrice || 0), 0) || 0;
  const paidOrders = ordersData?.filter((o) => o.isPaid).length || 0;
  const deliveredOrders = ordersData?.filter((o) => o.isDelivered).length || 0;
  const totalOrders = ordersData?.length || 0;
  const totalUsers = usersData?.length || 0;
  const totalProducts = productsData?.products?.length || 0;
  const outOfStock = productsData?.products?.filter((p) => p.countInStock === 0).length || 0;

  // تجهيز بيانات المبيعات الشهرية بناءً على تاريخ الطلب
  const salesByMonth = useMemo(() => {
    if (!ordersData) return {};

    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const monthlySales = Array(12).fill(0);

    ordersData.forEach(order => {
      if (!order.createdAt) return;
      const date = new Date(order.createdAt);
      const monthIndex = date.getMonth();
      monthlySales[monthIndex] += order.totalPrice || 0;
    });

    return {
      labels: months,
      datasets: [
        {
          label: "Sales ($)",
          data: monthlySales,
          backgroundColor: "rgba(75, 192, 192, 0.6)",
        },
      ],
    };
  }, [ordersData]);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Monthly Sales Overview" },
    },
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-5 text-center" style={{letterSpacing:'1px',fontSize:'2.2rem',color:'#222'}}>Admin Dashboard</h2>

      {(ordersLoading || usersLoading || productsLoading) && (
        <div className="d-flex justify-content-center my-5">
          <div className="spinner-border text-dark" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      {(ordersError || usersError || productsError) && (
        <div className="alert alert-danger text-center">
          {ordersError?.data?.message || usersError?.data?.message || productsError?.data?.message || ordersError?.error || usersError?.error || productsError?.error || "Error loading dashboard data."}
        </div>
      )}

      <div className="row gx-0 mb-5 align-items-center" style={{background:'#fafbfc',border:'1px solid #eee',borderRadius:'18px',overflow:'hidden'}}>
        <div className="col-6 col-md-3 border-end" style={{borderColor:'#ededed'}}>
          <div className="py-4 px-2 text-center">
            <div className="text-uppercase small text-muted mb-2" style={{letterSpacing:'0.08em'}}>Total Sales</div>
            <div className="display-5 fw-semibold mb-0" style={{color:'#222'}}>${totalSales.toLocaleString()}</div>
          </div>
        </div>
        <div className="col-6 col-md-3 border-end" style={{borderColor:'#ededed'}}>
          <div className="py-4 px-2 text-center">
            <div className="text-uppercase small text-muted mb-2" style={{letterSpacing:'0.08em'}}>Orders</div>
            <div className="display-5 fw-semibold mb-0" style={{color:'#222'}}>{totalOrders}</div>
            <div className="d-flex justify-content-center gap-2 mt-1">
              <span className="badge bg-light text-success border border-success fw-normal">Paid: {paidOrders}</span>
              <span className="badge bg-light text-primary border border-primary fw-normal">Delivered: {deliveredOrders}</span>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3 border-end" style={{borderColor:'#ededed'}}>
          <div className="py-4 px-2 text-center">
            <div className="text-uppercase small text-muted mb-2" style={{letterSpacing:'0.08em'}}>Users</div>
            <div className="display-5 fw-semibold mb-0" style={{color:'#222'}}>{totalUsers}</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="py-4 px-2 text-center">
            <div className="text-uppercase small text-muted mb-2" style={{letterSpacing:'0.08em'}}>Products</div>
            <div className="display-5 fw-semibold mb-0" style={{color:'#222'}}>{totalProducts}</div>
            <div className="small mt-2">
              <span className="badge bg-danger bg-opacity-10 text-danger border border-danger fw-normal">Out of Stock: {outOfStock}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-5 align-items-stretch">
        <div className="col-12 col-lg-8 mb-4 mb-lg-0">
          <div className="bg-white border rounded-3 p-4 h-100 d-flex flex-column justify-content-between" style={{minHeight:320}}>
            <div className="mb-3 fw-semibold text-uppercase text-muted small" style={{letterSpacing:'0.08em'}}>Monthly Sales Overview</div>
            {Array.isArray(salesByMonth.labels) && Array.isArray(salesByMonth.datasets) ? (
              <Bar data={salesByMonth} options={options} />
            ) : (
              <div className="alert alert-info">No sales data to display.</div>
            )}
          </div>
        </div>
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">
          <div className="bg-white border rounded-3 p-4 mb-4">
            <div className="mb-3 fw-semibold text-uppercase text-muted small" style={{letterSpacing:'0.08em'}}>Recent Orders</div>
            <div className="list-group list-group-flush" style={{maxHeight:'180px',overflowY:'auto'}}>
              {ordersData?.slice(-5).reverse().map((order) => (
                <div key={order._id} className="list-group-item d-flex flex-wrap align-items-center justify-content-between py-2 px-0 border-0">
                  <div>
                    <span className="fw-semibold">#{order._id.substring(order._id.length - 6)}</span> &mdash; {order.user?.firstName} {order.user?.lastName}
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-bold" style={{color:'#222'}}>${order.totalPrice.toFixed(2)}</span>
                    <span className={`badge ${order.isPaid ? 'bg-success bg-opacity-10 text-success border border-success fw-normal' : 'bg-warning bg-opacity-10 text-warning border border-warning fw-normal'}`}>{order.isPaid ? 'Paid' : 'Unpaid'}</span>
                  </div>
                </div>
              ))}
              {!ordersData?.length && <div className="list-group-item text-secondary">No recent orders.</div>}
            </div>
          </div>
          <div className="bg-white border rounded-3 p-4">
            <div className="mb-3 fw-semibold text-uppercase text-muted small" style={{letterSpacing:'0.08em'}}>Stock Status</div>
            <div className="list-group list-group-flush" style={{maxHeight:'180px',overflowY:'auto'}}>
              {productsData?.products?.slice(0, 5).map((product) => (
                <div key={product._id} className="list-group-item d-flex flex-wrap align-items-center justify-content-between py-2 px-0 border-0">
                  <div className="text-truncate" style={{maxWidth:120}}>{product.name}</div>
                  <span className={`badge ${product.countInStock === 0 ? 'bg-danger bg-opacity-10 text-danger border border-danger fw-normal' : 'bg-success bg-opacity-10 text-success border border-success fw-normal'}`}>{product.countInStock === 0 ? 'Out' : 'In'} Stock</span>
                </div>
              ))}
              {!productsData?.products?.length && <div className="list-group-item text-secondary">No products found.</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardScreen;
