import React from "react";
import { Link, useParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import LoadState from "../components/LoadState.jsx";
import { money } from "../components/ProductCard.jsx";
export default function ProductPage({ add }) {
  const { productId } = useParams();
  const state = useProducts(productId);
  const p = state.data;
  return (
    <>
      <Link to="/catalog">← Назад в каталог</Link>
      <LoadState state={state} />
      {!state.loading &&
        !state.error &&
        (p ? (
          <section className="product-detail">
            <div className="product-detail__visual">
              <img
                className="product-detail__image"
                src={p.image}
                alt={p.name}
              />
            </div>
            <div className="product-detail__info">
              <span className={p.badgeClass}>{p.badge}</span>
              <h1>{p.name}</h1>
              <p>{p.description}</p>
              <p>
                Рейтинг: {p.rating} / 5 · Артикул SP-
                {String(p.id).padStart(3, "0")}
              </p>
              <p>{p.inStock ? "В наличии" : "Нет в наличии"}</p>
              <p className="product-detail__price">{money(p.price)}</p>
              <div className="hero-actions">
                <button
                  className="button button--secondary"
                  disabled={!p.inStock}
                  onClick={() => add(p.id)}
                >
                  В корзину
                </button>
                <Link
                  className="button button--primary"
                  to={"/order?product=" + p.id}
                >
                  Оставить заявку
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <h1>Товар не найден</h1>
        ))}
    </>
  );
}
