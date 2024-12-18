import { useLoading } from '@/context/LoadingContext';
import { useEffect, useState } from 'react';

const useFetchOnce = (fetchFunction, params) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const { loading, setLoading } = useLoading();

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true); // Set global loading to true
      try {
        const result = await fetchFunction(params);
        if (isMounted) setData(result);
      } catch (err) {
        if (isMounted) setError(err);
      } finally {
        if (isMounted) {
          setLoading(false); // Set global loading to false
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [fetchFunction, params, setLoading]);

  return { data: data || [], loading, error };
};

export default useFetchOnce;
