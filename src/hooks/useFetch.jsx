import { useLoading } from '@/context/LoadingContext';
import { useEffect, useRef, useState } from 'react';

const useFetchOnce = (fetchFunction, params) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const { loading, setLoading } = useLoading();
  const isMounted = useRef(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const result = await fetchFunction(params);
        if (isMounted.current) setData(result);
      } catch (err) {
        if (isMounted.current) setError(err);
      } finally {
        if (isMounted.current) {
          setLoading(false);
        }
      }
      isMounted.current = true;
    };

    fetchData();

    return () => {
      isMounted.current = false;
    };
  }, [params]);

  return { data, loading, error };
};

export default useFetchOnce;
