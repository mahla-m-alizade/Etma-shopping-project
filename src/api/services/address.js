import { getAddressController, getGeoController, handleAddressController } from '../controllers/address';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { getAddressUrl, getGeoUrl, handleAddressUrl } from '../utils/urls';

export const getGeo = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getGeoUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getGeoController(result);
};

export const getAddress = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getAddressUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getAddressController(result);
};

export const handleAddress = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${handleAddressUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return handleAddressController(result);
}; 