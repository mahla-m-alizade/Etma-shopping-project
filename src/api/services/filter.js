import { AUTH_HEADER, config } from '../configs/constants';
import { getFiltersUrl } from '../configs/urls';
import { getFiltersController } from '../controllers/filter';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const getFilters = async ({ ...params }) => {
    const  result  = await post(
        `${config.API_URL}${getFiltersUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );    

    return getFiltersController(result);
}; 