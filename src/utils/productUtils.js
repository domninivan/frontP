export const categories = {
  mouse: "Мышки",
  keyboard: "Клавиатуры",
  headset: "Гарнитуры",
};
export const initialFilters = {
  query: "",
  category: "",
  min: "",
  max: "",
  sort: "default",
};
export function filterProducts(products, f) {
  const norm = (s) => s.toLowerCase().replaceAll("ё", "е").trim();
  const sorters = {
    default: (a, b) => a.id - b.id,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "name-asc": (a, b) => a.name.localeCompare(b.name, "ru"),
    "name-desc": (a, b) => b.name.localeCompare(a.name, "ru"),
  };
  return products
    .filter(
      (p) =>
        norm(p.name).includes(norm(f.query)) &&
        (!f.category || p.category === f.category) &&
        (f.min === "" || p.price >= Number(f.min)) &&
        (f.max === "" || p.price <= Number(f.max)),
    )
    .sort(sorters[f.sort] || sorters.default);
}
