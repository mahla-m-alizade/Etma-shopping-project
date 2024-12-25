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

  useEffect(() => {
    localStorage?.setItem('businessId', +businessId);
  }, [businessId]);

  const changeBusinessId = useCallback((newBusinessId) => {
    setBusinessId(+newBusinessId);
  }, []);

  return {
    businessId: +businessId,
    changeBusinessId
  };
}
