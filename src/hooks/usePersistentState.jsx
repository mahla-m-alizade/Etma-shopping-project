'use client';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react';

const PersistentStateContext = createContext();

export function PersistentStateProvider({ children }) {
  const [state, setState] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);

  const staticValues = {
    businessId: '4',
    categoryId: '24',
    productId: '14'
  };

  const isDevelopment = process.env.NODE_ENV === 'development';

  // Load initial state from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') {
      setIsLoaded(true);
      return;
    }

    const loadState = () => {
      const loadedState = {};

      Object.keys(staticValues).forEach((key) => {
        if (isDevelopment && staticValues[key]) {
          loadedState[key] = staticValues[key];
        } else {
          try {
            const stored = localStorage.getItem(key);
            loadedState[key] = stored !== null ? JSON.parse(stored) : '';
          } catch (error) {
            console.error(`Error loading "${key}":`, error);
            loadedState[key] = '';
          }
        }
      });

      setState(loadedState);
      setIsLoaded(true);
    };

    loadState();
  }, [isDevelopment]);

  const updateValue = useCallback(
    (key, newValue) => {
      setState((prev) => ({ ...prev, [key]: newValue }));

      if (!isDevelopment || !staticValues[key]) {
        try {
          localStorage.setItem(key, JSON.stringify(newValue));
        } catch (error) {
          console.error(`Error saving "${key}":`, error);
        }
      }
    },
    [isDevelopment]
  );

  const getValue = useCallback(
    (key, defaultValue = '') => {
      return state[key] ?? defaultValue;
    },
    [state]
  );

  if (!isLoaded) {
    return <div>Loading...</div>; // Or your loading component
  }

  return (
    <PersistentStateContext.Provider value={{ state, updateValue, getValue }}>
      {children}
    </PersistentStateContext.Provider>
  );
}

// { value: businessId } = usePersistentState('businessId')
export function usePersistentState(key, initialValue = '') {
  const context = useContext(PersistentStateContext);

  if (!context) {
    throw new Error(
      'usePersistentState must be used within PersistentStateProvider'
    );
  }

  const { getValue, updateValue } = context;

  return {
    value: getValue(key, initialValue),
    updateValue: (newValue) => updateValue(key, newValue)
  };
}
