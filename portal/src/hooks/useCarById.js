import { useEffect, useState } from "react";
import { fetchCarById } from "../servises/portalApi";

export function useCarById(id) {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setCar(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCarById(id);
        if (!cancelled) {
          setCar(data);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || "Failed to load car");
          setCar(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return { car, loading, error };
}

