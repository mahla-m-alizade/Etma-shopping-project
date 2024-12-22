import { useCallback, useEffect, useState } from 'react';

export function useCategoryId() {
  const [] = getCategories();
  const [categoryId, setCategoryId] = useState(() => {
    return typeof window !== 'undefined'
      ? localStorage.getItem('categoryId')
      : initialCategoryId;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('categoryId', +categoryId);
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
