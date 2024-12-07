import {
  getBusinessBff,
  getCategoriesBff,
  getGeoBff,
  getProductBff,
  getProductPricingBff,
  getProductsBff,
  handleLoginBff,
  handleProductBff,
  handleProductPricingBff
} from './bff';
import {
  getBusinessData,
  getCategoriesData,
  getGeoData,
  getProductData,
  getProductPricingData,
  getProductsData,
  handleLoginData,
  handleProductData,
  handleProductPricingData
} from './data';
import { post } from './fetch';
import {
  getBusinessUrl,
  getCategoriesUrl,
  getGeoUrl,
  getProductPricingUrl,
  getProductsUrl,
  getProductUrl,
  handleProductUrl,
  handleSendAndCheckMessageUrl
} from './urls';

export const getBusiness = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getBusinessUrl}`,
    {
      ...getBusinessData,
      ...data
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getBusinessBff(result);
};

export const getCategories = async ({ businessID }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getCategoriesUrl}`,
    {
      ...getCategoriesData,
      BusinessID: businessID
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getCategoriesBff(result);
};

export const getGroups = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getGroupsUrl}`,
    {
      ...getGroupsData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getGroupsBff(result);
};

export const getFilter = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getFiltersUrl}`,
    {
      ...getFilterData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return await getFilterBff(result);
};

export const handleForm = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleFormUrl}`,
    {
      ...handleFormData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleFormBff(result);
};

export const getGeo = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getGeoUrl}`,
    {
      ...getGeoData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getGeoBff(result);
};

export const handleLogin = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSendAndCheckMessageUrl}`,
    {
      ...handleLoginData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleLoginBff(result);
};

export const getProducts = async (data) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductsUrl}`,
    {
      ...getProductsData,
      ...data
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getProductsBff(result);
};

export const getProduct = async (data) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductUrl}`,
    {
      ...getProductData,
      ...data
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );

  return getProductBff(result);
};

export const handleProduct = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductUrl}`,
    {
      ...handleProductData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return handleProductBff(result);
};

export const getProductPricing = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductPricingUrl}`,
    {
      ...getProductPricingData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return await getProductPricingBff(result);
};

export const handleProductPricing = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductPricingUrl}`,
    {
      ...handleProductPricingData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleProductPricingBff(result);
};

export const getProductSendingMethod = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductSendingMethodUrl}`,
    {
      ...getProductSendingMethodData,
      ...data,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const handleProductSendingMethod = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductSendingMethodUrl}`,
    {
      ...handleProductSendingMethodData,
      ...data,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const getProductSupplyRange = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductSupplyRangeUrl}`,
    {
      ...getProductSupplyRangeData,
      ...data,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const handleProductSupplyRange = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductSupplyRangeUrl}`,
    {
      ...handleProductSupplyRangeData,
      ...data,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const getAddress = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getAddressUrl}`,
    {
      ...getAddressData,
      ...data,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const handleAddress = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleAddressUrl}`,
    {
      ...handleAddressData,
      ...data,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

