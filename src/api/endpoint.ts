import {
  getBusinessListBff,
  getCategoryListBff,
  getProductListBff,
} from './bff';
import {
  getBusinessListData,
  getCategoryListData,
  getProductListData,
} from './data';
import api from './fetch';
import { url } from './urls';

const isMobile =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );

const getBusinessList = async (data = {}) => {
  const { result } = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getBusinessList}`,
    {
      ...getBusinessListData,
      ...data,
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
    { next: { revalidate: 1000 } },
  );
  return getBusinessListBff({ data: result, isMobile });
};

const getProductList = async (data: object) => {
  const { result } = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getProductList}`,
    {
      ...getProductListData,
      ...data,
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
    { next: { revalidate: 1000 } },
  );

  return getProductListBff({ data: result });
};

const getCategoryList = async () => {
  const { result } = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getCategoryList}`,
    getCategoryListData,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
    },
    { next: { revalidate: 1000 } },
  );

  return getCategoryListBff({
    data: result,
  });
};

export { getBusinessList, getCategoryList, getProductList };
