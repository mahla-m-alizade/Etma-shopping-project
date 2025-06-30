import { getSupplyRangeController, handleSupplyRangeController } from '../controllers/supplyRange';
import { deleteSupplyRangeTranslator } from '../translator/supplyRange';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { getSupplyRangeUrl, handleSupplyRangeUrl } from '../utils/urls';

export const getSupplyRange = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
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
            ...authHeader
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
            ...authHeader
        }
    );

    return handleSupplyRangeController(result);
}; 