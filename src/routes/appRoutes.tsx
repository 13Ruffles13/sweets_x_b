import { Route, Routes } from "react-router";
import { CustomerOrders } from "./customer-orders/customerOrdersRoute";
import { MainHomeRoute } from "./home/MainHomeRoute";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainHomeRoute />}></Route>
      <Route path="/orders" element={<CustomerOrders />}></Route>
    </Routes>
  );
}
