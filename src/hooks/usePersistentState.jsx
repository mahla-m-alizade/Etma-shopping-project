'use client';
import { useCallback, useEffect, useState } from 'react';

export function usePersistentState(key, initialValue = '') {
    const [value, setValue] = useState(() => {
        // Initialize state with the value from localStorage, if available
        const storedValue = localStorage?.getItem(key);
        return storedValue !== null ? JSON.parse(storedValue) : initialValue;
    });

    useEffect(() => {
        // Synchronize localStorage whenever `value` changes
        if (value !== undefined && value !== null) {
            localStorage?.setItem(key, JSON.stringify(value));
        }
    }, [key, value]);

    const updateValue = useCallback((newValue) => {
        setValue(newValue);
    }, []);

    return {
        value,
        updateValue
    };
}
