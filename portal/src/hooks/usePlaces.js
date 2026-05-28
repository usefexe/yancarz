import { useState, useEffect } from 'react';
import { apiUrl } from '../config/api';

export function usePlaces() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPlaces() {
      try {
        const res = await fetch(apiUrl("/api/shared/Place"), {
          headers: { accept: "*/*" },
        });
        if (!res.ok) throw new Error("Failed to fetch places");
        const data = await res.json();
        
        if (Array.isArray(data) && data.length > 0) {
          if (typeof data[0] === "string") {
            setPlaces(data.map((p) => ({ id: p, name: p })));
            return;
          }
          const mapped = data
            .map((item, i) => ({
              id: item.id || String(i),
              name: item.name || item.cityName || item.label || "",
            }))
            .filter((p) => p.id && p.name);
          setPlaces(mapped);
        }
      } catch (err) {
        console.error("Error fetching places:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPlaces();
  }, []);

  return { places, loading, error };
}
