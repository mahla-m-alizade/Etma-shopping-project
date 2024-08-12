import api from './api';
import { mapBackendToFrontend } from './interpreter';
import { url } from './urls';

const isMobile =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );

export const getBusinessList = async (data: object) => {
  const { result } = await api.post(
    `${process.env.NEXT_PUBLIC_API_URL}${url.getBusinessList}`,
    data,
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` },
    { next: { revalidate: 1000 } },
  );

  return mapBackendToFrontend(result, isMobile);
};
