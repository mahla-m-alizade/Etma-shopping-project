<<<<<<< HEAD
import { AUTH_HEADER, config } from '../utils/constants';
import { getAddressUrl, getGeoUrl, handleAddressUrl } from '../utils/urls';
import { getAddressController, getGeoController, handleAddressController } from '../controllers/address';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getGeo = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getGeoUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
        }
    );

    return handleAddressController(result);
=======
import { AUTH_HEADER, config } from '../utils/constants';
import { getAddressUrl, getGeoUrl, handleAddressUrl } from '../utils/urls';
import { getAddressController, getGeoController, handleAddressController } from '../controllers/address';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getGeo = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getGeoUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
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
            ...AUTH_HEADER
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
            ...AUTH_HEADER
        }
    );

    return handleAddressController(result);
>>>>>>> cc2f1a1 (first commit-first branch)
}; 