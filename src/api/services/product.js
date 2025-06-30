import {
  getProductController,
  getProductPricingController,
  getProductsController,
  getProductSendingMethodController,
  getSendingMethodController,
  handleProductController,
  handleProductPricingController,
  handleProductSendingMethodController
} from '../controllers/product';
import {
  deleteProductPricingTranslator,
  getProductsTranslator
} from '../translator/product';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import {
  getPricingUrl,
  getProductSendingMethodUrl,
  getProductsUrl,
  getProductUrl,
  getSendingMethodUrl,
  handlePricingUrl,
  handleProductSendingMethodUrl,
  handleProductUrl
} from '../utils/urls';

export const getProduct = async ({ ...params }) => {
  const { result } = await post(
    `${config.API_URL}${getProductUrl}`,
    {
      ...getCommonKeys(),
      ...params
    },
    {
      ...authHeader
    }
  );

  return getProductController(result);
};

export const getProducts = async ({
  pageCount,
  isExist,
  pageIndex,
  businessId,
  selectedItems,
  search,
  ...params
}) => {
  const { result } = await post(
    `${config.API_URL}${getProductsUrl}`,
    {
      ...getCommonKeys(),
      ...params,
      ...getProductsTranslator({
        pageCount,
        isExist,
        pageIndex,
        businessId,
        selectedItems,
        search
      })
    },
    {
      ...authHeader
    }
  );

  return getProductsController(result);
};

export const handleProduct = async ({ ...params }) => {
  const result = await post(
    `${config.API_URL}${handleProductUrl}`,
    {
      ...getCommonKeys(),
      ...params
    },
    {
      ...authHeader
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
      ...authHeader
    }
  );

  return getProductPricingController(result);
};

export const handleProductPricing = async ({ ...params }) => {
  const result = await post(
    `${config.API_URL}${handlePricingUrl}`,
    {
      ...getCommonKeys(),
      ...params
    },
    {
      ...authHeader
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
      ...authHeader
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
      ...authHeader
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
      ...authHeader
    }
  );

  return getProductSendingMethodController(result);
};

export const handleProductSendingMethod = async ({ ...params }) => {
  const result = await post(
    `${config.API_URL}${handleProductSendingMethodUrl}`,
    {
      ...getCommonKeys(),
      ...params
    },
    {
      ...authHeader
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
      ...authHeader
    }
  );

  return handleProductSendingMethodController(result);
};
