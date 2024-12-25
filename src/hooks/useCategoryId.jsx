'use client';

import { getCategories } from '@/api/endpoint';
import { useCallback, useEffect, useState } from 'react';

export function useCategoryId({ initialCategoryId }) {
  const [] = getCategories();
  const [categoryId, setCategoryId] = useState('');

  useEffect(() => {
    (async () => {
      const categoryId = await localStorage?.getItem('categoryId');
      setCategoryId(categoryId);
    })();
  }, []);

  useEffect(() => {
    localStorage?.setItem('categoryId', +categoryId);
  }, [categoryId]);

  const changeCategoryId = useCallback((newCategoryId) => {
    setCategoryId(+newCategoryId);
  }, []);

  return {
    categoryId: +categoryId,
    changeCategoryId
  };
}
