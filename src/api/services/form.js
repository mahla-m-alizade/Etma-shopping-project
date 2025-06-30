import { handleFormTranslator } from '../translator/form';
import { authHeader, config } from '../utils/constants';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';
import { handleFormUrl } from '../utils/urls';

export const handleForm = async ({ productId, id, value, ...params }) => {
    const result = await post(
        `${config.API_URL}${handleFormUrl}`,
        {
            ...getCommonKeys(),
            ...params,
            ...handleFormTranslator({ productId, id, value })
        },
        {
            ...authHeader
        }
    );

    return handleFormController(result);
}; 