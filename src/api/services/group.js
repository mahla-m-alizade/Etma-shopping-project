import { getGroupsController } from '../controllers/group';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { getGroupsUrl } from '../utils/urls';


export const getGroups = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getGroupsUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );
    return getGroupsController(result);
};