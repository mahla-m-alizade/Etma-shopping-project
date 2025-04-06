import { getGroupsBff } from '../bff';
import { getGroupsUrl } from '../routes/urls';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getGroups = async ({ businessId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getGroupsUrl}`,
        {
            ...getCommonKeys(),
            businessId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getGroupsBff(result);
}; 