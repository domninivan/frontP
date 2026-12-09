import React from "react";
import { categories, initialFilters } from "../utils/productUtils.js";
export default function CatalogControls({ filters: f, setFilters }) {
  const change = (e) => setFilters({ ...f, [e.target.name]: e.target.value });
  return (
    <form
      className="catalog-filters spa-controls"
      onSubmit={(e) => e.preventDefault()}
    >
      <label>
        Поиск по названию
        <input
          name="query"
          value={f.query}
          onChange={change}
          placeholder="Например, Mouse"
        />
      </label>
      <label>
        Категория
        <select name="category" value={f.category} onChange={change}>
          <option value="">Все категории</option>
          {Object.entries(categories).map(([v, n]) => (
            <option key={v} value={v}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label>
        Цена от
        <input
          type="number"
          min="0"
          name="min"
          value={f.min}
          onChange={change}
        />
      </label>
      <label>
        Цена до
        <input
          type="number"
          min="0"
          name="max"
          value={f.max}
          onChange={change}
        />
      </label>
      <label>
        Сортировка
        <select name="sort" value={f.sort} onChange={change}>
          {[
            ["default", "По умолчанию"],
            ["price-asc", "Сначала дешевле"],
            ["price-desc", "Сначала дороже"],
            ["name-asc", "Название А–Я"],
            ["name-desc", "Название Я–А"],
          ].map(([v, n]) => (
            <option value={v} key={v}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <button
        className="button button--secondary"
        type="button"
        onClick={() => setFilters(initialFilters)}
      >
        Сбросить
      </button>
    </form>
  );
}
