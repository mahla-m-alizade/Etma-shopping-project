import {
  getBusinessListBff,
  getCategoryListBff,
  getProductListBff,
  getProductParameterBff,
} from './bff';
import {
  getBusinessListData,
  getCategoryListData,
  getProductListData,
  getProductParameterData,
} from './data';
import { post } from './fetch';
import {
  getBusinessListUrl,
  getCategoryListUrl,
  getProductListUrl,
  getProductParameterUrl,
} from './urls';

export const getBusinessList = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getBusinessListUrl}`,
    {
      ...getBusinessListData,
      ...data,
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
  );
  return getBusinessListBff(result);
};

export const getProductList = async (data: object) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductListUrl}`,
    {
      ...getProductListData,
      ...data,
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
  );

  return getProductListBff(result);
};

export const getCategoryList = async () => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getCategoryListUrl}`,
    getCategoryListData,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
    },
  );

  return getCategoryListBff(result);
};

export const getProductParameter = async () => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductParameterUrl}`,
    getProductParameterData,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
    },
  );

  return getProductParameterBff(result);
};
