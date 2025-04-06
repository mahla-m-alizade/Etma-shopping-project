import { handleFormBff } from '../bff';
import { handleFormUrl } from '../routes/urls';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const handleForm = async ({
    businessId,
    productId,
    id,
    value,
    typeInput
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${handleFormUrl}`,
        {
            ...getCommonKeys(),
            formType: 2,
            businessId,
            relationID: productId,
            formDetailID: id,
            selectedValues: value + '',
            formData: null
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return handleFormBff(result);
}; 