'use client';
import {
  createBasket,
  deleteBasket,
  getBasket,
  updateBasket
} from '@/api/services/basket';
import { usePersistentState } from '@/hooks/usePersistentState';
import { createContext, useContext, useEffect, useMemo } from 'react';

const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const { value: basketData, updateValue: setBasketData } = usePersistentState(
    'basket',
    []
  );

  const fetchBasket = async () => {
    try {
      const result = await getBasket();
      if (result) {
        setBasketData(result);
      }
    } catch (error) {
      console.error('Error fetching basket:', error);
    }
  };

  useEffect(() => {
    fetchBasket();
  }, []);

  const handleCreateBasket = async (basketItem) => {
    try {
      const result = await createBasket(basketItem);
      if (result) {
        await fetchBasket();
      }
      return result;
    } catch (error) {
      console.error('Error creating basket item:', error);
      throw error;
    }
  };

  const handleUpdateBasket = async (basketItem) => {
    try {
      const result = await updateBasket(basketItem);
      if (result) {
        await fetchBasket();
      }
      return result;
    } catch (error) {
      console.error('Error updating basket item:', error);
      throw error;
    }
  };

  const handleDeleteBasket = async (id) => {
    try {
      const result = await deleteBasket({ id });
      if (result) {
        await fetchBasket();
      }
      return result;
    } catch (error) {
      console.error('Error deleting basket item:', error);
      throw error;
    }
  };

  const contextValue = useMemo(
    () => ({
      basketData,
      handleCreateBasket,
      handleUpdateBasket,
      handleDeleteBasket,
      fetchBasket
    }),
    [basketData]
  );

  return (
    <BasketContext.Provider value={contextValue}>
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error('useBasket must be used within a BasketProvider');
  }
  return context;
};
