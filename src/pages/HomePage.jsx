import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useProducts } from "../hooks/useProducts.js";
import LoadState from "../components/LoadState.jsx";
import ProductList from "../components/ProductList.jsx";
export default function HomePage({ add }) {
  const state = useProducts();
  const [slide, setSlide] = useState(1);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSlide((s) => (s % 3) + 1), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <section className="hero-section">
        <div className="hero-section__inner">
          <div>
            <p className="eyebrow">PC PERIPHERY · SHOPPROJECT</p>
            <h1 className="hero-title">Техника для работы, учёбы и игр</h1>
            <p className="hero-lead">
              Мыши, клавиатуры и гарнитуры для дома и офиса — с понятными
              описаниями, честными характеристиками и ценами без сюрпризов.
            </p>
            <Link className="button button--primary button--lg" to="/catalog">
              Перейти в каталог
            </Link>
          </div>
          <div>
            <img
              className="spa-hero-image"
              src={"/images/hero-" + slide + ".webp"}
              alt="Рабочее место с компьютерной периферией"
            />
            <div className="hero-actions">
              <button
                className="button button--secondary"
                aria-label="Предыдущий слайд"
                onClick={() => setSlide((s) => ((s + 1) % 3) + 1)}
              >
                ←
              </button>
              <span>{slide} / 3</span>
              <button
                className="button button--secondary"
                aria-label="Следующий слайд"
                onClick={() => setSlide((s) => (s % 3) + 1)}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>
      <h2>Популярные товары</h2>
      <LoadState state={state} />
      {!state.loading && !state.error && (
        <ProductList products={(state.data || []).slice(0, 3)} add={add} />
      )}
      <section className="section">
        <h2>Периферия под ваши задачи</h2>
        <p>
          Удобный выбор, понятные характеристики и помощь с подбором. Соберите
          рабочее место в одном каталоге.
        </p>
      </section>
    </>
  );
}
