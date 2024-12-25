'use client';
import { useLoading } from '@/context/LoadingContext';
import { useEffect, useRef, useState } from 'react';

const useFetchOnce = (fetchFunction, params) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const { loading, setLoading } = useLoading();
  const isNotMount = useRef(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const result = await fetchFunction(params);
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        isNotMount.current = false;
        setLoading(false);
      }
    };
    if (isNotMount.current && !params[0]) {
      fetchData();
    }
  }, [params]);
  return { data, loading, error };
};

export default useFetchOnce;
