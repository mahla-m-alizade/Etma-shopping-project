'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getInfo } from '../api/apis';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    region: '',
    address: '',
    address_id: ''
  });

  useEffect(() => {
    const checkToken = async () => {
      const cookieString = document.cookie;
      try {
        const cookieParts = cookieString?.split('; ');
        const tokenCookie = cookieParts.find((cookie) =>
          cookie.startsWith(`${'tokens'}=`)
        );

        if (tokenCookie) {
          const [, tokenValue] = tokenCookie.split('=');
          if (tokenValue && tokenValue.trim() !== '') {
            setIsLoggedIn(true);
            await getProfile();
          } else {
            setIsLoggedIn(false);
          }
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        console.error('Error checking authentication token:', error);
        setIsLoggedIn(false);
      }
    };

    checkToken();
  }, []);

  const handleToken = async (items) => {
    try {
      const res = await handleLogin(items);
      if (res.token) {
        document.cookie = `tokens=${res.token}; path=/;`;
        setIsLoggedIn(true);
      }
      if (res.state === 'wrong') {
        setError('رمز وارد شده صحیح نمی باشد.');
      }
    } catch (error) {
      console.error('Error fetching token:', error);
    }
  };

  const getProfile = async () => {
    try {
      const res = await getInfo();
      setProfile({
        name: res.name,
        address: res.address,
        region: res.region,
        address_id: res.address_id
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const login = async ({ phoneNumber, code }) => {
    await handleToken({ phoneNumber, code });
    await getProfile();
  };

  const logout = () => {
    document.cookie = 'tokens=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, profile, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
