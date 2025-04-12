import { AUTH_HEADER, config } from '../configs/constants';
import { handleSendMessageUrl } from '../configs/urls';
import { getCodeController, getTokenController, sendMessageController } from '../controllers/auth';
import { handleProductSendingMethodController } from '../controllers/product';
import { getTokenTranslator, sendMessageTranslator } from '../translator/auth';
import { post } from '../utils/fetch';

export const sendMessage = async ({ phoneNumber, message, id, param, userID, ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSendMessageUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...sendMessageTranslator({ phoneNumber, message, id, param, userID })
        },
        {
            ...AUTH_HEADER
        }
    );

    return sendMessageController(result);
};

export const getCode = async ({ phoneNumber, id, param, userID, ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSendMessageUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...getCodeTranslator({ phoneNumber, id, param, userID, ...params })
        },
        {
            ...AUTH_HEADER
        }
    );

    return getCodeController(result);
};

export const getToken = async ({ phoneNumber, id, otp, ...params }) => {
    const result = await post(
        `${config.API_URL}${handleSendMessageUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...getTokenTranslator({ phoneNumber, id, otp })
        },
        {
            ...AUTH_HEADER
        }
    );

    return getTokenController(result);
}; 