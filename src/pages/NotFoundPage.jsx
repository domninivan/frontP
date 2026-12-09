import React from "react";
import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <>
      <h1>404 — Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь на главную.</p>
      <Link className="button button--primary" to="/">
        На главную
      </Link>
    </>
  );
}
