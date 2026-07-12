import { useEffect, useState, useCallback } from 'react';
import api from '../services/api.js';

export default function useFetch(url, deps = []) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    api
      .get(url, { signal: controller.signal })
      .then((res) => setData(res.data))
      .catch((err) => {
        if (err.name !== 'CanceledError') setError('Something went wrong while fetching data.');
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();

  }, [url]);

  useEffect(() => {
    const cancel = refetch();
    return cancel;

  }, deps);

  return { data, isLoading, error };
}
