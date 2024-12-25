'use client';
import { useCallback, useEffect, useState } from 'react';

export function useBusinessId() {
  const [businessId, setBusinessId] = useState('');

  useEffect(() => {
    (async () => {
      const businessId = await localStorage?.getItem('businessId');
      setBusinessId(businessId);
    })();
  }, []);

  const changeBusinessId = useCallback((newBusinessId) => {
    localStorage?.setItem('businessId', +newBusinessId);
    setBusinessId(+newBusinessId);
  }, []);

  return {
    businessId: +businessId,
    changeBusinessId
  };
}
