import React from "react";
export default function LoadState({ state }) {
  if (state.loading) return <p role="status">Загрузка товаров…</p>;
  if (state.error)
    return (
      <div role="alert">
        <p>{state.error}</p>
        <button className="button button--primary" onClick={state.retry}>
          Повторить загрузку
        </button>
      </div>
    );
  return null;
}
