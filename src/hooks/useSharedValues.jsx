import { useCallback, useEffect, useState } from 'react';

export function useSharedValues() {
  const [businessId, setBusinessId] = useState(() => {
    return typeof window !== 'undefined'
      ? localStorage.getItem('businessId')
      : initialBusinessId;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('businessId', +businessId);
    }
  }, [businessId]);

  const changeBusinessId = useCallback((newBusinessId) => {
    setBusinessId(+newBusinessId);
  }, []);

  return {
    businessId: +businessId,
    changeBusinessId
  };
}
