import { AUTH_HEADER, config } from "../configs/constants";
import { browserCacheUrl } from "../configs/urls";
import {
    createBasketController,
    deleteBasketController,
    getBasketByIdController,
    getBasketController,
    updateBasketController
} from "../controllers/basket";
import {
    createBasketTranslator,
    deleteBasketTranslator,
    getBasketTranslator,
    getBasketTranslatorById,
    updateBasketTranslator
} from "../translator/basket";
import { post } from "../utils/fetch";
import { getCommonKeys } from "../utils/getCommonKeys";

export const getBasket = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...getBasketTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    return getBasketController(result);
};

export const getBasketById = async ({ id, ...params }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...getBasketTranslatorById({ id })
        },
        {
            ...AUTH_HEADER
        }
    );

    return getBasketByIdController(result);
};

export const createBasket = async ({ name, price, count, productId, description, picture, ...params }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...createBasketTranslator({ name, price, count, productId, description, picture })
        },
        {
            ...AUTH_HEADER
        }
    );

    return createBasketController(result);
};

export const updateBasket = async ({ id, name, price, count, productId, description, picture, ...params }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...updateBasketTranslator({ id, name, price, count, productId, description, picture, ...params })
        },
        {
            ...AUTH_HEADER
        }
    );

    return updateBasketController(result);
};

export const deleteBasket = async ({ id, ...params }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...deleteBasketTranslator({ id })
        },
        {
            ...AUTH_HEADER
        }
    );

    return deleteBasketController(result);
};