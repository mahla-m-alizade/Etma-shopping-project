'use client';
import { useCallback, useEffect, useState } from 'react';

export function usePersistentState(key, initialValue = '') {
    const [value, setValue] = useState(initialValue);

    useEffect(() => {
        (async () => {
            const storedValue = await localStorage?.getItem(key);
            setValue(storedValue || initialValue);
        })();
    }, [key, initialValue]);

    useEffect(() => {
        if (value !== null && value !== undefined) {
            localStorage?.setItem(key, value);
        }
    }, [key, value]);

    const changeValue = useCallback((newValue) => {
        setValue(newValue);
    }, []);

    return {
        value,
        changeValue
    };
}
