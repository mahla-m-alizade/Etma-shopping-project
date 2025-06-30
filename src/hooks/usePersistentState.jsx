'use client';
import { isDevelopment, staticValues } from '@/api/utils/constants';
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

  const devMode = isDevelopment();

  // Load initial state from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') {
      setIsLoaded(true);
      return;
    }

    const loadState = () => {
      const loadedState = {};

      Object.keys(staticValues).forEach((key) => {
        if (devMode) {
          loadedState[key] = staticValues[key];
          console.log(
            `🔧 Development Mode: Using static value for ${key}:`,
            staticValues[key]
          );
        } else {
          try {
            const stored = localStorage.getItem(key);
            loadedState[key] =
              stored !== null ? JSON.parse(stored) : staticValues[key] || '';
          } catch (error) {
            console.error(`Error loading "${key}":`, error);
            loadedState[key] = staticValues[key] || '';
          }
        }
      });

      setState(loadedState);
      setIsLoaded(true);
    };

    loadState();
  }, [devMode]);

  const updateValue = useCallback(
    (key, newValue) => {
      setState((prev) => ({ ...prev, [key]: newValue }));

      if (!devMode) {
        try {
          localStorage.setItem(key, JSON.stringify(newValue));
        } catch (error) {
          console.error(`Error saving "${key}":`, error);
        }
      } else {
        console.log(
          `🔧 Development Mode: Updated ${key} in memory only:`,
          newValue
        );
      }
    },
    [devMode]
  );

  const getValue = useCallback(
    (key, defaultValue = '') => {
      // در development mode اگر مقدار در state نباشد، از staticValues استفاده کن
      if (devMode && !state[key] && staticValues[key]) {
        return staticValues[key];
      }
      return state[key] ?? defaultValue;
    },
    [state, devMode]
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
