<<<<<<< HEAD
import { AUTH_HEADER, config } from '../utils/constants';
import { getGroupsUrl } from '../utils/urls';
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
=======
import { AUTH_HEADER, config } from '../utils/constants';
import { getGroupsUrl } from '../utils/urls';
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
>>>>>>> cc2f1a1 (first commit-first branch)
