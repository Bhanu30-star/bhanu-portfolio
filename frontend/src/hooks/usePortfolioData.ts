import { useCallback, useEffect, useState } from 'react';

interface UseAsyncDataResult<T> {
  data: T;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function usePortfolioData<T>(
  fetcher: () => Promise<T>,
  fallbackData: T,
): UseAsyncDataResult<T> {
  const [data, setData] = useState<T>(fallbackData);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch {
      setError('Could not reach the backend API. Showing cached portfolio data.');
      setData(fallbackData);
    } finally {
      setLoading(false);
    }
  }, [fetcher, fallbackData]);

  useEffect(() => {
    void load();
  }, [load]);

  return { data, loading, error, refetch: load };
}
