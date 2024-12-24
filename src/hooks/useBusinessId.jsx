'use client';

import { useCallback, useEffect, useState } from 'react';

export function useBusinessId() {
  let localStorage = typeof window !== 'undefined' ? localStorage : null;

  const [businessId, setBusinessId] = useState(() => {
    return typeof window !== 'undefined' && localStorage?.getItem('businessId');
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage?.setItem('businessId', +businessId);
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
