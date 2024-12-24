'use client';

import { useCallback, useEffect, useState } from 'react';

export function useProductId({ initialProductId }) {
  let localStorage = typeof window !== 'undefined' ? localStorage : null;
  const [productId, setProductId] = useState(() => {
    return typeof window !== 'undefined'
      ? localStorage?.getItem('productId')
      : initialProductId;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage?.setItem('productId', +productId);
    }
  }, [productId]);

  const changeProductId = useCallback((newProductId) => {
    setProductId(+newProductId);
  }, []);

  return {
    productId: +productId,
    changeProductId
  };
}
