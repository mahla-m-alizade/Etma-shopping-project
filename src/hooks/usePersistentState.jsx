'use client';
import { useCallback, useEffect, useState } from 'react';

export function usePersistentState(key, initialValue = '') {
  const [value, setValue] = useState(initialValue);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedValue = localStorage.getItem(key);
      setValue(storedValue !== null ? JSON.parse(storedValue) : initialValue);
      setIsInitialized(true);
    }
  }, [key, initialValue]);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }, [key, value, isInitialized]);

  const updateValue = useCallback((newValue) => {
    setValue(newValue);
  }, []);

  return {
    value,
    updateValue
  };
}
