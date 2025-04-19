import { AUTH_HEADER, config } from '../configs/constants';
import { getAccountUrl, handleAccountUrl } from '../configs/urls';
import { getAccountController, handleAccountController } from '../controllers/account';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';


export const handleAccount = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${handleAccountUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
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
            ...AUTH_HEADER
        }
    );

    return getAccountController(result);
};