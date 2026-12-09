// UI зависит только от этих функций. Для backend задайте VITE_API_URL.
const endpoint = import.meta.env.VITE_API_URL || "/products.json";
export async function getProducts(signal) {
  const response = await fetch(endpoint, { signal });
  if (!response.ok)
    throw new Error("Не удалось загрузить товары. Попробуйте ещё раз.");
  const data = await response.json();
  if (
    !Array.isArray(data) ||
    data.some(
      (p) =>
        !Number.isInteger(p.id) ||
        typeof p.name !== "string" ||
        !Number.isFinite(p.price),
    )
  )
    throw new Error("Некорректный формат данных каталога.");
  return data;
}
export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find((p) => String(p.id) === String(productId)) || null;
}
