import React from "react";
import ProductCard from "./ProductCard.jsx";
export default function ProductList({ products, add }) {
  return products.length ? (
    <div className="products-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} add={add} />
      ))}
    </div>
  ) : (
    <p role="status">Товары не найдены. Измените условия поиска.</p>
  );
}
