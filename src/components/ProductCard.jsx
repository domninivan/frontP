import React from "react";
import { Link } from "react-router-dom";
export const money = (n) => n.toLocaleString("ru-RU") + " ₽";
export default function ProductCard({ product: p, add }) {
  return (
    <article className="product-card">
      <Link to={"/catalog/" + p.id} className="product-card__media">
        <img
          className="product-card__image"
          src={p.image}
          alt={p.name}
          loading="lazy"
        />
      </Link>
      <div className="product-card__body">
        <span className={p.badgeClass}>{p.badge}</span>
        <h3 className="product-card__title">{p.name}</h3>
        <p className="product-card__description">{p.description}</p>
        <p>{p.inStock ? "В наличии" : "Нет в наличии"}</p>
        <p className="product-card__price">{money(p.price)}</p>
        <div className="product-card__actions">
          <Link className="button button--primary" to={"/catalog/" + p.id}>
            Подробнее
          </Link>
          <button
            disabled={!p.inStock}
            className="button button--secondary"
            onClick={() => add(p.id)}
          >
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
