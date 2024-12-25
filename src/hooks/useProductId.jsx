'use client';

import { useCallback, useEffect, useState } from 'react';

export function useProductId({ initialProductId }) {
  const [productId, setProductId] = useState('');

  useEffect(() => {
    (async () => {
      const productId = localStorage?.getItem('productId');
      setProductId(productId);
    })();
  }, []);

  useEffect(() => {
    localStorage?.setItem('productId', +productId);
  }, [productId]);

  const changeProductId = useCallback((newProductId) => {
    setProductId(+newProductId);
  }, []);

  return {
    productId: +productId,
    changeProductId
  };
}
