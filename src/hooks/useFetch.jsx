'use client';
import { useEffect, useRef, useState } from 'react';

const useFetch = (fetchFunction, params = {}) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const isNotMount = useRef(true);
  const paramsRef = useRef(params);

  const fetchData = async (body) => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction(body);
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      isNotMount.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      isNotMount.current ||
      JSON.stringify(paramsRef.current) !== JSON.stringify(params)
    ) {
      paramsRef.current = params;
      fetchData(params);
    }
  }, [params]);

  const refetch = () => {
    fetchData(params);
  };

  return { data, loading, error, refetch };
};

export default useFetch;
