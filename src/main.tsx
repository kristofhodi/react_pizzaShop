import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AllPizza from "./pages/AllPizza";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import OnePizza from "./pages/OnePizza";
import EditPizza from "./pages/EditPizza";
import CartPage from "./pages/CartPage";
import Header from "./Header";
import AddPizza from "./pages/AddPizza";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AllPizza />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/add-pizza" element={<AddPizza />} />
        <Route path="/pizza/:id" element={<OnePizza />} />
        <Route path="/edit-pizza/:id" element={<EditPizza />} />
        <Route path="*" element={<h1>Gatyesz</h1>} />
      </Routes>
    </BrowserRouter>
    <ToastContainer />
  </StrictMode>,
);
