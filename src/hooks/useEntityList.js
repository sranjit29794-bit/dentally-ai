import { useCallback, useEffect, useState } from "react";
import { dataClient } from "@/lib/dataClient";

export function useEntityList(entityName, query = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const key = JSON.stringify(query || {});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await dataClient.entities[entityName].filter(JSON.parse(key));
      setItems(Array.isArray(result) ? result : result?.items ?? []);
      setError(null);
    } catch (e) {
      setError(e);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [entityName, key]);

  useEffect(() => {
    load();
  }, [load]);

  return { items, loading, error, reload: load };
}
