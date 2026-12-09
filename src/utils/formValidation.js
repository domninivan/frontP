export function validateForm(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Введите имя (не менее 2 символов).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Введите корректный e-mail.";
  if (!/^(?:7|8)\d{10}$/.test(v.phone.replace(/[^\d]/g, "")))
    e.phone = "Введите российский телефон из 11 цифр, начиная с +7 или 8.";
  if (!v.product) e.product = "Выберите товар или консультацию.";
  if (!v.comment.trim()) e.comment = "Введите комментарий.";
  if (!v.consent) e.consent = "Необходимо согласие на обработку данных.";
  return e;
}
