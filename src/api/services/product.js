import {
    getProductBff,
    getProductPricingBff,
    getProductSendingMethodBff,
    getProductsBff,
    getSendingMethodBff,
    handleProductBff,
    handleProductPricingBff,
    handleProductSendingMethodBff
} from '../controller/product';
import { post } from '../fetch';
import {
    getPricingUrl,
    getProductSendingMethodUrl,
    getProductUrl,
    getProductsUrl,
    getSendingMethodUrl,
    handlePricingUrl,
    handleProductSendingMethodUrl,
    handleProductUrl
} from '../routes/urls';
import { getCommonKeys } from '../utils';

export const getProducts = async ({
    businessId,
    productId,
    categoryId,
    selectedItems,
    minPrice,
    maxPrice,
    search,
    pageIndex,
    pageCount = 10,
    isExist = 1,
    country,
    province,
    city
}) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getProductsUrl}`,
        {
            ...getCommonKeys(),
            businessId,
            categoryId: +categoryId,
            searchArray: selectedItems,
            minPrice,
            maxPrice,
            search,
            pageIndex,
            pageCount,
            isExist,
            country,
            province,
            city
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getProductsBff(result);
};

export const getProduct = async ({ businessId, productId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getProductUrl}`,
        {
            ...getCommonKeys(),
            businessId,
            productId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getProductBff(result);
};

export const handleProduct = async ({
    businessId,
    categoryId,
    productType,
    productName,
    productMemo,
    mainPhotoLink,
    id
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleProductUrl}`,
        {
            ...getCommonKeys(),
            businessId,
            categoryId,
            productType,
            productName,
            productMemo,
            mainPhotoLink,
            id
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleProductBff(result);
};

export const getProductPricing = async ({ productId, businessId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getPricingUrl}`,
        {
            ...getCommonKeys(),
            productId,
            businessId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getProductPricingBff(result);
};

export const handleProductPricing = async ({
    id,
    productId,
    originalPrice,
    price,
    parameters,
    code,
    count,
    businessId,
    memo
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handlePricingUrl}`,
        {
            ...getCommonKeys(),
            id,
            productId,
            originalPrice,
            price,
            parameters,
            code,
            count,
            businessId,
            memo
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleProductPricingBff(result);
};

export const deleteProductPricing = async ({ id }) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handlePricingUrl}`,
        {
            ...getCommonKeys(),
            id,
            isDeleted: true
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleProductPricingBff(result);
};

export const getSendingMethod = async ({ id, productId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            id,
            productId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getSendingMethodBff(result);
};

export const getProductSendingMethod = async ({ id, productId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getProductSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            id,
            productId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getProductSendingMethodBff(result);
};

export const handleProductSendingMethod = async ({
    businessId,
    productId,
    addressId,
    sendingMethodId,
    periodSending,
    cost,
    supplyRangeId,
    id
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleProductSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            businessId,
            productId,
            addressId,
            sendingMethodId,
            periodSending,
            cost,
            supplyRangeId,
            id
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleProductSendingMethodBff(result);
};

export const deleteProductSendingMethod = async ({ id }) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleProductSendingMethodUrl}`,
        {
            ...getCommonKeys(),
            id,
            isDeleted: true
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleProductSendingMethodBff(result);
}; 