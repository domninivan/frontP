import React from "react";
import { useState } from "react";
import { useProducts } from "../hooks/useProducts.js";
import LoadState from "../components/LoadState.jsx";
import CatalogControls from "../components/CatalogControls.jsx";
import ProductList from "../components/ProductList.jsx";
import { filterProducts, initialFilters } from "../utils/productUtils.js";
export default function CatalogPage({ add }) {
  const state = useProducts();
  const [f, setF] = useState(initialFilters);
  const products = filterProducts(state.data || [], f);
  return (
    <>
      <h1>Каталог товаров</h1>
      <p>Мыши, клавиатуры и гарнитуры для работы и игр.</p>
      <div className="catalog-layout">
        <CatalogControls filters={f} setFilters={setF} />
        <section aria-label="Товары">
          <LoadState state={state} />
          {!state.loading && !state.error && (
            <>
              <p>Найдено: {products.length}</p>
              <ProductList products={products} add={add} />
            </>
          )}
        </section>
      </div>
    </>
  );
}
