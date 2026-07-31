import { useCallback, useEffect, useState } from "react";

import { getSatellites } from "../lib/api";

const DEFAULT_LIMIT = 20;

/**
 * Paginated satellite data from the backend.
 * Owns page state, loading and error so the page component stays declarative.
 */
export default function useSatellites(initialLimit = DEFAULT_LIMIT) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(initialLimit);
  const [offset, setOffset] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    getSatellites({ limit, offset, signal: controller.signal })
      .then((data) => {
        setItems(data.items);
        setTotal(data.total);
      })
      .catch((err) => {
        if (err.name === "CanceledError" || err.code === "ERR_CANCELED") return;
        setError(err);
      })
      .finally(() => {
        // Ignore the finally from an aborted request that already returned.
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [limit, offset]);

  const page = Math.floor(offset / limit) + 1;
  const pageCount = Math.max(1, Math.ceil(total / limit));

  const nextPage = useCallback(() => {
    setOffset((prev) => (prev + limit < total ? prev + limit : prev));
  }, [limit, total]);

  const prevPage = useCallback(() => {
    setOffset((prev) => Math.max(0, prev - limit));
  }, [limit]);

  return {
    items,
    total,
    limit,
    offset,
    page,
    pageCount,
    loading,
    error,
    nextPage,
    prevPage,
    setLimit,
  };
}
