'use client';
import { useCallback, useEffect, useState } from 'react';

export function useAddressId() {
  const [addressId, setAddressId] = useState();

  useEffect(() => {
    (async () => {
      const addressId = await localStorage?.getItem('addressId');
      setAddressId(addressId);
    })();
  }, []);

  useEffect(() => {
    localStorage?.setItem('addressId', +addressId);
  }, [addressId]);

  const changeAddressId = useCallback((newAddressId) => {
    setAddressId(+newAddressId);
  }, []);

  return {
    addressId: +addressId,
    changeAddressId
  };
}
