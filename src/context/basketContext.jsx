import React, { createContext, useContext, useEffect, useState } from 'react';

const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
    const [basket, setBasket] = useState(() => {
        // Retrieve the basket from localStorage on initial load
        const storedBasket = localStorage.getItem('userBasket');
        return storedBasket ? JSON.parse(storedBasket) : [];
    });

    // Update localStorage whenever the basket state changes
    useEffect(() => {
        localStorage.setItem('userBasket', JSON.stringify(basket));
    }, [basket]);

    const updateBasket = (meal) => {
        setBasket((prevBasket) => {
            let updatedBasket = [...prevBasket];

            // Find existing meal index
            const existingMealIndex = updatedBasket.findIndex(
                (item) => item.id === meal.id
            );

            if (existingMealIndex !== -1) {
                if (meal.count === 0) {
                    // Remove the meal if count is 0
                    updatedBasket.splice(existingMealIndex, 1);
                } else {
                    // Update the meal count
                    updatedBasket[existingMealIndex] = meal;
                }
            } else if (meal.count > 0) {
                // Add the new meal
                updatedBasket.push(meal);
            }

            return updatedBasket;
        });
    };

    const handleClearBasket = () => {
        setBasket([]);
    }

    return (
        <BasketContext.Provider value={{ basket, updateBasket, handleClearBasket }}>
            {children}
        </BasketContext.Provider>
    );
};

export const useBasket = () => useContext(BasketContext);

