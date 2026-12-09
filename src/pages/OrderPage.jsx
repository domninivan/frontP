import React from "react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import FormField from "../components/FormField.jsx";
import LoadState from "../components/LoadState.jsx";
import { validateForm } from "../utils/formValidation.js";
export default function OrderPage() {
  const [params] = useSearchParams(),
    state = useProducts();
  const empty = {
    name: "",
    email: "",
    phone: "",
    product: params.get("product") || "",
    comment: "",
    consent: false,
  };
  const [v, setV] = useState(empty),
    [errors, setErrors] = useState({}),
    [status, setStatus] = useState("");
  const change = (e) => {
    setV({
      ...v,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
    setStatus("");
  };
  const submit = async (e) => {
    e.preventDefault();
    const issues = validateForm(v);
    setErrors(issues);
    if (Object.keys(issues).length) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 600));
    setStatus("success");
    setV(empty);
  };
  return (
    <>
      <h1>Оформить заявку</h1>
      <p>
        Учебная форма: заявка проверяется и подготавливается локально, без
        отправки на сервер.
      </p>
      <LoadState state={state} />
      <form className="order-form spa-order" noValidate onSubmit={submit}>
        {[
          ["name", "Имя", "text"],
          ["email", "E-mail", "email"],
          ["phone", "Телефон", "tel"],
        ].map(([name, label, type]) => (
          <FormField key={name} name={name} label={label} error={errors[name]}>
            <input
              id={name}
              name={name}
              type={type}
              value={v[name]}
              onChange={change}
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? name + "-error" : undefined}
            />
          </FormField>
        ))}
        <FormField
          name="product"
          label="Товар или тема заявки"
          error={errors.product}
        >
          <select
            id="product"
            name="product"
            value={v.product}
            onChange={change}
          >
            <option value="">Выберите товар</option>
            {(state.data || []).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
            <option value="consultation">Консультация</option>
          </select>
        </FormField>
        <FormField name="comment" label="Комментарий" error={errors.comment}>
          <textarea
            id="comment"
            name="comment"
            value={v.comment}
            onChange={change}
          />
        </FormField>
        <FormField
          name="consent"
          label="Согласие на обработку данных"
          error={errors.consent}
        >
          <input
            id="consent"
            type="checkbox"
            name="consent"
            checked={v.consent}
            onChange={change}
          />
        </FormField>
        <button
          className="button button--primary"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Подготовка…" : "Отправить заявку"}
        </button>
        {status === "success" && (
          <p role="status">
            Заявка успешно подготовлена! Это демонстрация, данные не
            отправлялись на сервер.
          </p>
        )}
      </form>
    </>
  );
}
