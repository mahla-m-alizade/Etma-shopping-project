import { getAccountController, handleAccountController } from '../controllers/account';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { getAccountUrl, handleAccountUrl } from '../utils/urls';


export const handleAccount = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleAccountUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );
    return handleAccountController(result);
};


export const getAccount = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getAccountUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );

    return getAccountController(result);
};