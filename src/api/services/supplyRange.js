<<<<<<< HEAD
import { AUTH_HEADER, config } from '../utils/constants';
import { getSupplyRangeUrl, handleSupplyRangeUrl } from '../utils/urls';
import { getSupplyRangeController, handleSupplyRangeController } from '../controllers/supplyRange';
import { deleteSupplyRangeTranslator } from '../translator/supplyRange';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getSupplyRange = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return getSupplyRangeController(result);
};

export const handleSupplyRange = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleSupplyRangeController(result);
};

export const deleteSupplyRange = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...deleteSupplyRangeTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleSupplyRangeController(result);
=======
import { AUTH_HEADER, config } from '../utils/constants';
import { getSupplyRangeUrl, handleSupplyRangeUrl } from '../utils/urls';
import { getSupplyRangeController, handleSupplyRangeController } from '../controllers/supplyRange';
import { deleteSupplyRangeTranslator } from '../translator/supplyRange';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getSupplyRange = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return getSupplyRangeController(result);
};

export const handleSupplyRange = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleSupplyRangeController(result);
};

export const deleteSupplyRange = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...deleteSupplyRangeTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleSupplyRangeController(result);
>>>>>>> cc2f1a1 (first commit-first branch)
}; 