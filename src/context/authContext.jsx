'use client';
import { getCode, getToken } from '@/api/apis';
import { messages } from '@/api/utils/constants';
import { useRouter } from 'next/navigation';
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import { useNotification } from './notificationContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { setError, setText } = useNotification();

  useEffect(() => {
    const checkAuthToken = async () => {
      try {
        const token = getCookie('tokens');

        if (token) {
          setIsLoggedIn(true);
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

  const getCookie = (name) => {
    const cookies = document.cookie.split('; ').reduce((acc, cookie) => {
      const [key, value] = cookie.split('=');
      acc[key] = value;
      return acc;
    }, {});
    return cookies[name] || null;
  };

  const handleCode = async ({ phoneNumber }) => {
    const res = await getCode({ phoneNumber });

    if (res?.result[0].ID) {
      setText(res?.Msg || 'پیام ارسال شد');

      return res;
    }
    if (res?.Status === 0) {
      setError(res?.result[0]?.Msg);
    }
  };

  const handleLogin = async ({ phoneNumber, id, otp }) => {
    try {
      const { result } = await getToken({ phoneNumber, id, otp });

      const { RequestBody, Status, Msg } = result[0];
      if (Status === 1) {
        document.cookie = `tokens=${RequestBody}; path=/;`;
        setIsLoggedIn(true);
        setText(Msg || messages.successfulLogin);
        return true;
      }
      if (Status === 0) {
        setError(Msg);
      }
    } catch (error) {
      console.error('Error fetching token:', error);
    }
  };

  const handleLogout = async () => {
    try {
      // Clear the cookie from server-side
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });

      // Also attempt to clear from client-side for redundancy
      document.cookie =
        'tokens=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; domain=' +
        window.location.hostname +
        '; SameSite=Lax';
      document.cookie =
        'tokens=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';

      setIsLoggedIn(false);
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const contextValue = useMemo(
    () => ({
      isLoggedIn,
      handleCode, //درخواست کد OTP
      handleLogin, //ورود با OTP
      handleLogout,
      getCookie
    }),
    [isLoggedIn]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  if (!isClient) {
    return {
      isLoggedIn: false
    };
  }

  return context;
};
