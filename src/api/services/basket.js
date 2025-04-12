import { AUTH_HEADER, config } from "../configs/constants";
import { browserCacheUrl } from "../configs/urls";
import { deleteBasketController, getBasketController, handleBasketController } from "../controllers/basket";
import { deleteBasketTranslator, getBasketTranslator, handleBasketTranslator } from "../translator/basket";
import { post } from "../utils/fetch";
import { getCommonKeys } from "../utils/getCommonKeys";

export const getBasket = async ({ pageCount, pageIndex, id }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...getBasketTranslator({ phoneNumber, message, id, param, userID })
        },
        {
            ...AUTH_HEADER
        }
    );

    return getBasketController(result);
};

export const handleBasket = async ({ pageCount, pageIndex, id, title, count, price, variantId, ...params }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...handleBasketTranslator({ phoneNumber, message, id, param, userID })
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleBasketController(result);
};

export const deleteBasket = async ({ id }) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...deleteBasketTranslator({ phoneNumber, message, id, param, userID })
        },
        {
            ...AUTH_HEADER
        }
    );

    return deleteBasketController(result);
};