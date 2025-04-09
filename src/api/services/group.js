import { AUTH_HEADER, config } from '../configs/constants';
import { getGroupsUrl } from '../configs/urls';
import { getGroupsController } from '../controllers/group';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';


export const getGroups = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getGroupsUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );
    return getGroupsController(result);
};