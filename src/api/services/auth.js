import { getCodeBff, getTokenBff } from '../controller/auth';
import { handleProductSendingMethodBff } from '../controller/product';
import { post } from '../fetch';
import { handleSendMessageUrl } from '../routes/urls';
import { getCommonKeys } from '../utils';

export const sendMessage = async ({ PhoneNumber }) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
        {
            ...getCommonKeys(),
            accountToken: null,
            actcode: 1,
            mobile: PhoneNumber,
            message: Msg || 'پیام تستی پیش‌فرض',
            typeMessage: 1,
            deviceType: 1,
            idSelected: null,
            param: null,
            userID: null
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleProductSendingMethodBff(result);
};

export const getCode = async ({ PhoneNumber }) => {
    const { accountToken, ...restOfCommonKeys } = getCommonKeys();

    const requestBody = {
        ...restOfCommonKeys,
        actcode: 2,
        mobile: PhoneNumber,
        message: `اتما\ncode:******\nبرای دیگران نفرستید.`,
        typeMessage: 1,
        deviceType: 1,
        idSelected: null,
        param: null,
        userID: 0
    };

    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
        requestBody,
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getCodeBff(result);
};

export const getToken = async ({ PhoneNumber, id, otp }) => {
    const requestBody = {
        ...getCommonKeys(),
        accountToken: null,
        actcode: 3,
        mobile: PhoneNumber,
        message: 'تست پیامک******',
        typeMessage: 1,
        deviceType: 1,
        idSelected: id,
        param: otp,
        UserID: 0
    };

    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
        requestBody,
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getTokenBff(result);
}; 