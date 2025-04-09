'use client';
import { useCallback, useEffect, useState } from 'react';

export function usePersistentState(key, initialValue = '') {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    const storedValue = localStorage.getItem(key);
    try {
      return storedValue !== null ? JSON.parse(storedValue) : initialValue;
    } catch (e) {
      console.error(`Error parsing localStorage key "${key}":`, e);
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  const updateValue = useCallback((newValue) => {
    setValue(newValue);
  }, []);

  return { value, updateValue };
}
