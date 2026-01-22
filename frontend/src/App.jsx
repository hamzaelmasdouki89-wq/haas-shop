import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import HomeScreen from "./screens/HomeScreen";
import ProductScreen from "./screens/ProductScreen";
import CartScreen from "./screens/CartScreen";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ShippingScreen from "./screens/ShippingScreen";
import PaymentScreen from "./screens/PaymentScreen";
import PrivateRoute from "./components/PrivateRoute";
import PlaceOrderScreen from "./screens/PlaceOrderScreen";
import OrderScreen from "./screens/OrderScreen";
import ProfileScreen from "./screens/ProfileScreen";
import AdminRoute from "./components/AdminRoute";
import OrdersListScreen from "./screens/OrdersListScreen";
import { useEffect } from "react";
import ProductsListScreen from "./screens/ProductsListScreen";
import OrderListUserScreen from "./screens/OrderListUserScreen";
import CreateProductScreen from "./screens/CreateProductScreen";
import UpdateProductScreen from "./screens/UpdateProductScreen";
import UsersListScreen from "./screens/UsersListScreen";
import UpdateUserScreen from "./screens/UpdateUserScreen";
import AdminDashboardScreen from "./screens/AdminDashboardScreen";
import FAQScreen from "./screens/FAQScreen";

function App() {
  useEffect(() => {
    document.title = `torat-bladi.com`;
  });
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index path="/" element={<HomeScreen />} />
            <Route index path="/faq" element={<FAQScreen />} />
            <Route index path="/returns" element={<RegisterScreen />} />
            <Route index path="/page/:page" element={<HomeScreen />} />
            <Route index path="/search/:keyword" element={<HomeScreen />} />
            <Route
              index
              path="/search/:keyword/page/:page"
              element={<HomeScreen />}
            />
            <Route index path="/sort/:sortBy" element={<HomeScreen />} />
            <Route
              index
              path="/sort/:sortBy/:sortOrder"
              element={<HomeScreen />}
            />
            <Route path="/:id" element={<ProductScreen />} />
            <Route path="/cart" element={<CartScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />
          </Route>
          <Route path="/" element={<AppLayout />}>
            <Route path="" element={<PrivateRoute />}>
              <Route path="/shipping" element={<ShippingScreen />} />
              <Route path="/payment" element={<PaymentScreen />} />
              <Route path="/placeorder" element={<PlaceOrderScreen />} />
              <Route path="/order/:id" element={<OrderScreen />} />
              <Route path="/profile" element={<ProfileScreen />} />
              <Route path="/orderList" element={<OrderListUserScreen />} />
            </Route>

            <Route path="" element={<AdminRoute />}>
              <Route
                path="/admin/dashboard"
                element={<AdminDashboardScreen />}
              />
              <Route path="/admin/orderList" element={<OrdersListScreen />} />
              <Route
                path="/admin/productList"
                element={<ProductsListScreen />}
              />
              <Route
                path="/admin/productList/page/:page"
                element={<ProductsListScreen />}
              />
              <Route
                path="/admin/createProduct"
                element={<CreateProductScreen />}
              />
              <Route
                path="/admin/:id/update"
                element={<UpdateProductScreen />}
              />
              <Route path="/admin/userList" element={<UsersListScreen />} />
              <Route
                path="/admin/:id/updateUser"
                element={<UpdateUserScreen />}
              />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
