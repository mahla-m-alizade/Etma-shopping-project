import { getSupplyRangeBff, handleSupplyRangeBff } from '../bff';
import { getSupplyRangeUrl, handleSupplyRangeUrl } from '../routes/urls';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getSupplyRange = async ({ id }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            id
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getSupplyRangeBff(result);
};

export const handleSupplyRange = async ({
    name,
    provincesIds,
    cityIds,
    placeIds,
    id
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            name,
            provincesIds,
            cityIds,
            placeIds,
            id
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleSupplyRangeBff(result);
};

export const deleteSupplyRange = async ({ id }) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleSupplyRangeUrl}`,
        {
            ...getCommonKeys(),
            id,
            isDeleted: true
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleSupplyRangeBff(result);
}; 