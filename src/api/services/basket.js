<<<<<<< HEAD
import { getBasketController } from '../controllers/basket';
import {
    createBasketTranslator,
    getBasketTranslator,
    updateBasketTranslator
} from '../translator/basket';
import { AUTH_HEADER, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { browserCacheUrl } from '../utils/urls';

const getBaskets = async () => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...getBasketTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    const baskets = getBasketController(result);

    // Check if localStorage is available before using it
    if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('basket', JSON.stringify(await baskets));
    }
};

const getBasket = async ({ productId }) => {
    if (typeof window === 'undefined' || !window.localStorage) {
        return { basketParsedData: [] };
    }
    const basketData = await localStorage.getItem('basket');
    const basketParsedData = await JSON.parse(basketData);
    return { basketParsedData };
};

const postBasket = async (translatorData) => {
    try {
        return await post(
            `${config.API_URL}${browserCacheUrl}`,
            {
                ...getCommonKeys(),
                ...translatorData
            },
            {
                ...AUTH_HEADER
            }
        );
    } catch (error) {
        console.error('Basket API error:', error);
        throw error;
    }
};

const handleBasket = async ({ id: productId, count, product, ...params }) => {
    try {
        const { basketParsedData } = await getBasket({ productId });

        let isExisting = false;

        const filteredItem =
            basketParsedData && Array.isArray(basketParsedData)
                ? basketParsedData.filter((item) => item?.data?.id === productId)[0]
                : null;

        const id = filteredItem?.ID;
        const data = filteredItem?.data;

        const productData = data || product;

        const translatorData = id
            ? updateBasketTranslator({ id, count, product: productData })
            : createBasketTranslator({ product: productData });

        const result = await postBasket(translatorData);

        return result;
    } catch (error) {
        console.error('Error handling basket:', error);
        throw error;
    }
};

export { getBasket, getBaskets, handleBasket };

=======
import { getBasketController } from '../controllers/basket';
import {
    createBasketTranslator,
    getBasketTranslator,
    updateBasketTranslator
} from '../translator/basket';
import { AUTH_HEADER, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { browserCacheUrl } from '../utils/urls';

const getBaskets = async () => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...getBasketTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    const baskets = getBasketController(result);

    // Check if localStorage is available before using it
    if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('basket', JSON.stringify(await baskets));
    }
};

const getBasket = async ({ productId }) => {
    if (typeof window === 'undefined' || !window.localStorage) {
        return { basketParsedData: [] };
    }
    const basketData = await localStorage.getItem('basket');
    const basketParsedData = await JSON.parse(basketData);
    return { basketParsedData };
};

const postBasket = async (translatorData) => {
    try {
        return await post(
            `${config.API_URL}${browserCacheUrl}`,
            {
                ...getCommonKeys(),
                ...translatorData
            },
            {
                ...AUTH_HEADER
            }
        );
    } catch (error) {
        console.error('Basket API error:', error);
        throw error;
    }
};

const handleBasket = async ({ id: productId, count, product, ...params }) => {
    try {
        const { basketParsedData } = await getBasket({ productId });

        let isExisting = false;

        const filteredItem =
            basketParsedData && Array.isArray(basketParsedData)
                ? basketParsedData.filter((item) => item?.data?.id === productId)[0]
                : null;

        const id = filteredItem?.ID;
        const data = filteredItem?.data;

        const productData = data || product;

        const translatorData = id
            ? updateBasketTranslator({ id, count, product: productData })
            : createBasketTranslator({ product: productData });

        const result = await postBasket(translatorData);

        return result;
    } catch (error) {
        console.error('Error handling basket:', error);
        throw error;
    }
};

export { getBasket, getBaskets, handleBasket };

>>>>>>> cc2f1a1 (first commit-first branch)
