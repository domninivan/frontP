import React from "react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
export default function Header({ count }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="site-header__brand" to="/">
          ShopProject
        </Link>
        <button
          className="site-header__toggle"
          aria-label="Меню"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="navigation"
          aria-label="Основная навигация"
          className={"site-nav " + (open ? "site-nav--open" : "")}
        >
          <ul className="site-nav__list">
            {[
              ["/", "Главная"],
              ["/catalog", "Каталог"],
              ["/about", "О нас"],
              ["/contacts", "Контакты"],
              ["/order", "Оформить заявку"],
            ].map(([to, label]) => (
              <li key={to}>
                <NavLink
                  end={to === "/"}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    "site-nav__link " +
                    (isActive ? "site-nav__link--active" : "")
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          className="cart-button"
          to="/cart"
          aria-label={"Корзина: " + count}
        >
          🛒 <span>{count}</span>
        </Link>
      </div>
    </header>
  );
}
