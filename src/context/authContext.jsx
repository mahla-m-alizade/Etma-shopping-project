'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkAuthToken = async () => {
      try {
        const token = getCookie('tokens'); // Fetch token from cookies

        if (token) {
          setIsLoggedIn(true);
          await getProfile(); // Ensure this function is defined and functional
        } else {
          setIsLoggedIn(false);
        }
      } catch (err) {
        console.error('Error verifying authentication token:', err);
        setIsLoggedIn(false);
      }
    };

    checkAuthToken();
  }, []);

  // Helper function to parse cookies
  const getCookie = (name) => {
    const cookies = document.cookie.split('; ').reduce((acc, cookie) => {
      const [key, value] = cookie.split('=');
      acc[key] = value;
      return acc;
    }, {});
    return cookies[name] || null;
  };

  const contextValue = useMemo(
    () => ({
      isLoggedIn,
      error
    }),
    [isLoggedIn, error]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Ensure that the hook detects client-side execution.
  }, []);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  // Return default values during SSR
  if (!isClient) {
    return {
      isLoggedIn: false,
      error: null
    };
  }

  return context;
};
