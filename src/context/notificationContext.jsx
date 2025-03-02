'use client';

import Notification from '@/components/base/toast/Notification';
import { createContext, useCallback, useContext, useState } from 'react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {

  const [notification, setNotification] = useState(null);

  const setText = useCallback((message) => {
    if (!message) {
      setNotification(null);
      return;
    }
    setNotification({ message, isSuccess: true });
    setTimeout(() => setNotification(null), 3000);

    // setTimeout(() => setNotification(null), 3000);
  }, []);

  const setError = useCallback((message) => {
    if (!message) {
      setNotification(null);
      return;
    }
    setNotification({ message, isSuccess: false });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  return (
    <NotificationContext.Provider value={{ setText, setError }}>
      {children}
      {notification && (
        <Notification
          message={notification.message}
          isSuccess={notification.isSuccess}
        />
      )}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      'useNotification must be used within a NotificationProvider'
    );
  }

  return context;
}
