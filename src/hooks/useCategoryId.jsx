'use client';

import { getCategories } from '@/api/endpoint';
import { useCallback, useEffect, useState } from 'react';

export function useCategoryId({ initialCategoryId }) {
  let localStorage = typeof window !== 'undefined' ? localStorage : null;

  const [] = getCategories();
  const [categoryId, setCategoryId] = useState(() => {
    return typeof window !== 'undefined'
      ? localStorage?.getItem('categoryId')
      : initialCategoryId;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage?.setItem('categoryId', +categoryId);
    }
  }, [categoryId]);

  const changeCategoryId = useCallback((newCategoryId) => {
    setCategoryId(+newCategoryId);
  }, []);

  return {
    categoryId: +categoryId,
    changeCategoryId
  };
}
