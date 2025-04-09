import { AUTH_HEADER, config } from '../configs/constants';
import { handleFormUrl } from '../configs/urls';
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
}; 