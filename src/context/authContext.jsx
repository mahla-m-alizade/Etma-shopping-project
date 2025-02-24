'use client';
import { getCode, getToken } from '@/api/apis';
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
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { setError, setText } = useNotification();
  // const [profile, setProfile] = useState({
  //   name: '',
  //   region: '',
  //   address: '',
  //   address_id: ''
  // });

  useEffect(() => {
    const checkAuthToken = async () => {
      try {
        const token = getCookie('tokens');

        if (token) {
          setIsLoggedIn(true);
          await getProfile();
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

  const handleCode = async ({ PhoneNumber }) => {
    console.log(' mobile ', PhoneNumber);

    // const red = await getCode({ PhoneNumber }); ///mona
    const res = await getCode({ PhoneNumber });
    console.log('res in useAuth', res);

    if (res?.token) {
      setText(res[0]?.Msg);
      return { id };
    }
    if (res[0]?.Status === 0) {
      setError(res[0]?.Msg);
    }
  };

  const handleLogin = async ({ mobile, id, code }) => {
    try {
      const res = await getToken({ mobile, id, code });
      if (res?.token) {
        document.cookie = `tokens=${res.token}; path=/;`;
        setIsLoggedIn(true);
        setText(res[0]?.Msg || "ورود موفقیت‌آمیز بود");
      }
      if (res[0]?.Status === 0) {
        setError(res[0]?.Msg);
      }
    } catch (error) {
      console.error('Error fetching token:', error);
    }
  };


  const handleLogout = () => {
    document.cookie = 'tokens=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    setIsLoggedIn(false);
  };


  const contextValue = useMemo(
    () => ({
      isLoggedIn,
      handleCode,
      handleLogin,
      handleLogout
    }),
    [isLoggedIn]
  );

  // const getProfile = async () => {
  //   try {
  //     const res = await getInfo();
  //     setProfile({
  //       name: res.name,
  //       address: res.address,
  //       region: res.region,
  //       address_id: res.address_id
  //     });
  //   } catch (error) {
  //     console.error('Error fetching profile:', error);
  //   }
  // };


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
