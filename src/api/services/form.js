<<<<<<< HEAD
import { AUTH_HEADER, config } from '../utils/constants';
import { handleFormUrl } from '../utils/urls';
import { handleFormTranslator } from '../translator/form';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const handleForm = async ({ productId, id, value, ...params }) => {
    const result = await post(
        `${config.API_URL}${handleFormUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...handleFormTranslator({ productId, id, value })
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleFormController(result);
=======
import { AUTH_HEADER, config } from '../utils/constants';
import { handleFormUrl } from '../utils/urls';
import { handleFormTranslator } from '../translator/form';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const handleForm = async ({ productId, id, value, ...params }) => {
    const result = await post(
        `${config.API_URL}${handleFormUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...handleFormTranslator({ productId, id, value })
        },
        {
            ...AUTH_HEADER
        }
    );

    return handleFormController(result);
>>>>>>> cc2f1a1 (first commit-first branch)
}; 