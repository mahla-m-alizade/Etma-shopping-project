import {
  getBusinessBff,
  getCategoriesBff,
  getFiltersBff,
  getProductsBff,
} from './bff';
import {
  getBusinessData,
  getCategoriesData,
  getFiltersData,
  getProductsData,
} from './data';
import { post } from './fetch';
import {
  getBusinessUrl,
  getCategoriesUrl,
  getFiltersUrl,
  getProductsUrl,
} from './urls';

export const getBusiness = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getBusinessUrl}`,
    {
      ...getBusinessData,
      ...data,
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
  );
  return getBusinessBff(result);
};

export const getProductList = async (data: object) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductsUrl}`,
    {
      ...getProductsData,
      ...data,
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
  );

  return getProductsBff(result);
};

export const getCategoryList = async () => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getCategoriesUrl}`,
    getCategoriesData,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
    },
  );

  return getCategoriesBff(result);
};

export const getFilters = async () => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getFiltersUrl}`,
    getFiltersData,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
    },
  );

  return getFiltersBff(result);
};
