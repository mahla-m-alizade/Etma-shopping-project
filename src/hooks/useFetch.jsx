import { useLoading } from '@/context/LoadingContext';
import { useEffect, useState } from 'react';

const useFetchOnce = (fetchFunction, params) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const { loading, setLoading } = useLoading();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const result = await fetchFunction(params);
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
      isMounted.current = true;
    };

    fetchData();
  }, []);

  return { data, loading, error };
};

export default useFetchOnce;
