import api from './api';
import { url } from './urls';

export const getBusinessList = async (data: object) => {
  const res = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getBusinessList}`,
    data,
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
    { next: { revalidate: 1000 } },
  );
  return res
};
