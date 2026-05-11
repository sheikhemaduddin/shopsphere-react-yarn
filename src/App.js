import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./components/pages/Home";
import Products from "./components/pages/Products";
import ProductDetail from "./components/pages/ProductDetail";
import Cart from "./components/pages/Cart";
import Checkout from "./components/pages/Checkout";
import Orders from "./components/pages/Orders";
import Wishlist from "./components/pages/Wishlist";
import AdminDashboard from "./components/admin/AdminDashboard";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="products" element={<Products/>}/>
        <Route path="products/:id" element={<ProductDetail/>}/>
        <Route path="cart" element={<Cart/>}/>
        <Route path="checkout" element={<Checkout/>}/>
        <Route path="orders" element={<Orders/>}/>
        <Route path="wishlist" element={<Wishlist/>}/>
        <Route path="admin" element={<AdminDashboard/>}/>
      </Route>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>
  );
}