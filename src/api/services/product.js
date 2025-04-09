import { AUTH_HEADER, config } from '../configs/constants';
import {
    getPricingUrl,
    getProductSendingMethodUrl,
    getProductUrl,
    getProductsUrl,
    getSendingMethodUrl,
    handlePricingUrl,
    handleProductSendingMethodUrl,
    handleProductUrl
} from '../configs/urls';
import {
    getProductController,
    getProductPricingController,
    getProductSendingMethodController,
    getProductsController,
    getSendingMethodController,
    handleProductController,
    handleProductPricingController,
    handleProductSendingMethodController
} from '../controllers/product';
import { deleteProductPricingTranslator, getProductsTranslator } from '../translator/product';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getProducts = async ({
    ...params
}) => {
    const result  = await post(
        `${config.API_URL}${getProductsUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...getProductsTranslator(params)
        },
        {
            ...AUTH_HEADER
        }
    );
    
    return getProductsController(result);
};

export const getProduct = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getProductUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );
    return getProductController(result);
};

export const handleProduct = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${handleProductUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleProductController(result);
};

export const getProductPricing = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getPricingUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return getProductPricingController(result);
};

export const handleProductPricing = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${handlePricingUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleProductPricingController(result);
};

export const deleteProductPricing = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handlePricingUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...deleteProductPricingTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleProductPricingController(result);
};

export const getSendingMethod = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return getSendingMethodController(result);
};

export const getProductSendingMethod = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getProductSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return getProductSendingMethodController(result);
};

export const handleProductSendingMethod = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${handleProductSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleProductSendingMethodController(result);
};

export const deleteProductSendingMethod = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleProductSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...deleteProductSendingMethodTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleProductSendingMethodController(result);
}; 