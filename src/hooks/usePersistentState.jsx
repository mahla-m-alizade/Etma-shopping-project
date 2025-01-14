'use client';
import { useCallback, useEffect, useState } from 'react';

export function usePersistentState(key, initialValue = '') {
    const [value, setValue] = useState(initialValue); // Initial state doesn't rely on localStorage
    const [isInitialized, setIsInitialized] = useState(false); // Track initialization status

    useEffect(() => {
        // Initialize state with the value from localStorage after the component has mounted
        if (typeof window !== 'undefined') {
            const storedValue = localStorage.getItem(key);
            setValue(storedValue !== null ? JSON.parse(storedValue) : initialValue);
            setIsInitialized(true); // Mark as initialized after loading
        }
    }, [key, initialValue]);

    useEffect(() => {
        // Synchronize localStorage whenever `value` changes, but only after initialization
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
