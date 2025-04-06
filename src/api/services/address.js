import { getAddressBff, getGeoBff, handleAddressBff } from '../controller/address';
import { post } from '../fetch';
import { getAddressUrl, getGeoUrl, handleAddressUrl } from '../routes/urls';
import { getCommonKeys } from '../utils';

export const getGeo = async ({ actCode, IdSelected, businessId, parentId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getGeoUrl}`,
        {
            ...getCommonKeys(),
            actCode,
            IdSelected,
            businessId,
            parentId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getGeoBff(result);
};

export const getAddress = async ({ idSelected }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getAddressUrl}`,
        {
            ...getCommonKeys(),
            idSelected
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getAddressBff(result);
};

export const handleAddress = async ({
    title,
    countryId,
    provinceId,
    cityId,
    placeId,
    address,
    additionalAddress,
    zipCode,
    id,
    isDeleted
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleAddressUrl}`,
        {
            ...getCommonKeys(),
            title,
            countryId,
            provinceId,
            cityId,
            placeId,
            address,
            additionalAddress,
            zipCode,
            id,
            isDeleted
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleAddressBff(result);
}; 