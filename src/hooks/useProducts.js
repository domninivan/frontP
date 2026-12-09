import { useEffect, useState } from "react";
import { getProducts, getProductById } from "../api/productsApi.js";
export function useProducts(id) {
  const [data, setData] = useState(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true),
    [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    (id === undefined
      ? getProducts(controller.signal)
      : getProductById(id, controller.signal)
    )
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id, attempt]);
  return { data, error, loading, retry: () => setAttempt((x) => x + 1) };
}
