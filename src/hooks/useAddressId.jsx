'use client';
import { useCallback, useEffect, useState } from 'react';

export function useAddressId() {
  let localStorage = typeof window !== 'undefined' ? localStorage : null;

  const [addressId, setAddressId] = useState(() => {
    return typeof window !== 'undefined'
      ? localStorage?.getItem('addressId')
      : initialAddressId;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage?.setItem('addressId', +addressId);
    }
  }, [addressId]);

  const changeAddressId = useCallback((newAddressId) => {
    setAddressId(+newAddressId);
  }, []);

  return {
    addressId: +addressId,
    changeAddressId
  };
}
