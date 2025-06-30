import { getFiltersController } from '../controllers/filter';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { getFiltersUrl } from '../utils/urls';

export const getFilters = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${getFiltersUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getFiltersController(result);
}; 