'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);

  useEffect(() => {
    (async () => {
      const storedBasket = JSON.parse(
        await localStorage?.getItem('userBasket')
      );
      if (!storedBasket) return;
      setBasket(storedBasket);
    })();
  }, []);

  useEffect(() => {
    localStorage?.setItem('userBasket', JSON.stringify(basket));
  }, [basket]);

  const updateBasket = (meal) => {
    setBasket((prevBasket) => {
      let updatedBasket = [...prevBasket];

      const existingMealIndex = updatedBasket.findIndex(
        (item) => item.id === meal.id
      );

      if (existingMealIndex !== -1) {
        if (meal.count === 0) {
          updatedBasket.splice(existingMealIndex, 1);
        } else {
          updatedBasket[existingMealIndex] = meal;
        }
      } else if (meal.count > 0) {
        updatedBasket.push(meal);
      }

      return updatedBasket;
    });
  };

  const handleClearBasket = () => {
    setBasket([]);
  };

  return (
    <BasketContext.Provider value={{ basket, updateBasket, handleClearBasket }}>
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => useContext(BasketContext);
