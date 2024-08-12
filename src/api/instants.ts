import api from './api';
import {
  getBusinessListBff,
  getCategoryListBff,
  getProductListBff,
} from './interpreter';
import { url } from './urls';

const isMobile =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );

const getBusinessList = async (data: object) => {
  const { result } = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getBusinessList}`,
    data,
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
    { next: { revalidate: 1000 } },
  );

  return getBusinessListBff(result, isMobile);
};

const getProductList = async (data: object) => {
  const { result } = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getProductList}`,
    data,
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
    { next: { revalidate: 1000 } },
  );

  return getProductListBff(result);
};

const getCategoryList = async (data: object) => {
  const { result } = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getProductList}`,
    data,
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
    { next: { revalidate: 1000 } },
  );

  return getCategoryListBff(result);
};

export { getBusinessList, getCategoryList, getProductListBff };
