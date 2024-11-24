import {
  getBusinessBff,
  getCategoriesBff,
  getFiltersBff,
  getGeoBff,
  getGroupsBff,
  getProductBff,
  getProductParameterBff,
  getProductPricingBff,
  getProductsBff,
  handleInsertEditFormBff,
  handleInsertEditProductBff,
  handleInsertEditProductPricingBff,
  handleLoginBff
} from './bff';
import {
  getBusinessData,
  getCategoriesData,
  getFiltersData,
  getGeoData,
  getGroupsData,
  getProductData,
  getProductParameterData,
  getProductPricingData,
  getProductsData,
  handleInsertEditFormData,
  handleInsertEditProductData,
  handleInsertEditProductPricingData,
  handleLoginData
} from './data';
import { post } from './fetch';
import {
  getBusinessUrl,
  getCategoriesUrl,
  getFiltersUrl,
  getGeoUrl,
  getGroupsUrl,
  getProductParameterUrl,
  getProductPricingUrl,
  getProductsUrl,
  getProductUrl,
  handleInsertEditFormUrl,
  handleInsertEditProductPricingUrl,
  handleInsertEditProductUrl,
  handleSendAndCheckMessageUrl
} from './urls';

/*************************************************************.GET.*********************************************************************/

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

export const getProducts = async (data: object) => {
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

export const getProduct = async (data: object) => {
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

export const getCategories = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getCategoriesUrl}`,
    {
      ...getCategoriesData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getCategoriesBff(result);
};

export const getFilters = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getFiltersUrl}`,
    {
      ...getFiltersData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getFiltersBff(result);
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

export const getProductParameter = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductParameterUrl}`,
    {
      ...getProductParameterData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return await getProductParameterBff(result);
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

/*************************************************************.POST.*********************************************************************/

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

export const handleInsertEditProduct = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleInsertEditProductUrl}`,
    {
      ...handleInsertEditProductData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return handleInsertEditProductBff(result);
};

export const handleInsertEditForm = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleInsertEditFormUrl}`,
    {
      ...handleInsertEditFormData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleInsertEditFormBff(result);
};

export const handleInsertEditProductPricing = async (data = {}) => {
  debugger;
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleInsertEditProductPricingUrl}`,
    {
      ...handleInsertEditProductPricingData,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleInsertEditProductPricingBff(result);
};
