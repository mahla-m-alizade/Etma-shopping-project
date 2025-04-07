import { handleFormUrl } from '../configs/urls';
import { handleFormTranslator } from '../translator/form';
import { post } from '../utils/fetch';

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