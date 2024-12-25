import { useEffect, useState } from 'react';

const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const cookieString = document.cookie;
    const checkToken = () => {
      try {
        const cookieParts = cookieString.split('; ');
        const tokenCookie = cookieParts.find((cookie) =>
          cookie.startsWith(`${'tokens'}=`)
        );

        if (tokenCookie) {
          const [, tokenValue] = tokenCookie.split('=');
          setIsAuthenticated(
            tokenValue !== undefined &&
              tokenValue !== null &&
              tokenValue.trim() !== ''
          );
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Error checking authentication token:', error);
        setIsAuthenticated(false);
      }
    };

    checkToken();
  }, [cookieString]);

  return isAuthenticated;
};

export default useAuth;
