'use client';
import { useEffect, useRef, useState } from 'react';

const useFetch = (fetchFunction, params = {}) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const isNotMount = useRef(true);

  const fetchData = async () => {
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

  useEffect(() => {
    if (isNotMount.current) {
      fetchData();
    }
  }, [JSON.stringify(params)]); // Ensure dependency tracking

  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

export default useFetch;
