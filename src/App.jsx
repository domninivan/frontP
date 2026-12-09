import React from "react";
import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem("shopProjectCart") || "[]");
      return Array.isArray(data)
        ? data.filter(
            (e) =>
              Number.isInteger(e.id) && Number.isInteger(e.qty) && e.qty > 0,
          )
        : [];
    } catch {
      return [];
    }
  });
  const [notice, setNotice] = useState("");
  const location = useLocation();
  useEffect(() => {
    try {
      localStorage.setItem("shopProjectCart", JSON.stringify(cart));
    } catch {}
  }, [cart]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 3000);
      return () => clearTimeout(t);
    }
  }, [notice]);
  const change = (id, delta) =>
    setCart((old) => {
      const exists = old.find((e) => e.id === id);
      return (
        exists
          ? old.map((e) => (e.id === id ? { ...e, qty: e.qty + delta } : e))
          : [...old, { id, qty: delta }]
      ).filter((e) => e.qty > 0);
    });
  const add = (id) => {
    change(id, 1);
    setNotice("Товар добавлен в корзину");
  };
  return (
    <>
      <Header count={cart.reduce((s, e) => s + e.qty, 0)} />
      <main className="container spa-main">
        <Routes>
          <Route path="/" element={<HomePage add={add} />} />
          <Route path="/catalog" element={<CatalogPage add={add} />} />
          <Route
            path="/catalog/:productId"
            element={<ProductPage add={add} />}
          />
          <Route path="/order" element={<OrderPage />} />
          <Route
            path="/cart"
            element={
              <CartPage cart={cart} change={change} clear={() => setCart([])} />
            }
          />
          <Route
            path="/about"
            element={
              <>
                <h1>О ShopProject</h1>
                <p>
                  Компьютерная периферия для работы, учёбы и игр. Помогаем
                  выбрать мыши, клавиатуры и гарнитуры.
                </p>
                <p>Учебный магазин: покупка и оплата не производятся.</p>
              </>
            }
          />
          <Route
            path="/contacts"
            element={
              <>
                <h1>Контакты</h1>
                <p>
                  Для подбора периферии оставьте заявку через форму на сайте.
                </p>
                <p>Учебный проект ShopProject.</p>
              </>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p>© 2026 ShopProject</p>
          <p>Компьютерная периферия · КР №5 · React SPA</p>
        </div>
      </footer>
      {notice && (
        <div role="status" className="spa-notice">
          {notice}
        </div>
      )}
    </>
  );
}
