import { getAccountController, handleAccountController } from '../controller/account';
import { post } from '../fetch';
import { getAccountUrl, handelAccountUrl } from '../routes/urls';
import { getCommonKeys } from '../utils';

export const handleAccount = async (param) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handelAccountUrl}`,
        {
            ...getCommonKeys(),
            ...param
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleAccountController(result);
};

export const getAccount = async ({ param = null }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getAccountUrl}`,
        {
            ...getCommonKeys(),
            ...param
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getAccountController(result);
}; 