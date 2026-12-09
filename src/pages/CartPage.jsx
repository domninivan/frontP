import React from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import LoadState from "../components/LoadState.jsx";
import { money } from "../components/ProductCard.jsx";
export default function CartPage({ cart, change, clear }) {
  const state = useProducts();
  const rows = cart
    .map((e) => ({ ...e, p: state.data?.find((p) => p.id === e.id) }))
    .filter((e) => e.p);
  return (
    <>
      <h1>Корзина</h1>
      <LoadState state={state} />
      {!state.loading &&
        !state.error &&
        (rows.length ? (
          <>
            <ul className="spa-cart">
              {rows.map(({ p, qty }) => (
                <li key={p.id}>
                  <Link to={"/catalog/" + p.id}>{p.name}</Link>
                  <span>
                    {money(p.price)} × {qty}
                  </span>
                  <div>
                    <button
                      aria-label={"Уменьшить " + p.name}
                      onClick={() => change(p.id, -1)}
                    >
                      −
                    </button>{" "}
                    <button
                      aria-label={"Увеличить " + p.name}
                      onClick={() => change(p.id, 1)}
                    >
                      +
                    </button>{" "}
                    <button onClick={() => change(p.id, -qty)}>Удалить</button>
                  </div>
                </li>
              ))}
            </ul>
            <h2>
              Итого: {money(rows.reduce((s, e) => s + e.p.price * e.qty, 0))}
            </h2>
            <div className="hero-actions">
              <button className="button button--secondary" onClick={clear}>
                Очистить корзину
              </button>
              <Link className="button button--primary" to="/order">
                Оформить заявку
              </Link>
            </div>
          </>
        ) : (
          <p>
            Корзина пуста. <Link to="/catalog">Перейти в каталог</Link>
          </p>
        ))}
    </>
  );
}
