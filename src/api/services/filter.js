import { getFiltersBff } from '../bff';
import { post } from '../fetch';
import { getFiltersUrl } from '../routes/urls';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getFilters = async ({ categoryId, productId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getFiltersUrl}`,
        {
            ...getCommonKeys(),
            categoryId,
            productId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getFiltersBff(result);
}; 