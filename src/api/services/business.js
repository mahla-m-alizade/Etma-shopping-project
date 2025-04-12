import { AUTH_HEADER, config } from "../configs/constants";
import { getBusinessUrl } from "../configs/urls";
import { getBusinessController } from "../controllers/business";
import { post } from "../utils/fetch";
import { getCommonKeys } from "../utils/getCommonKeys";

// Business Management APIs
export const getBusiness = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${getBusinessUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    
    return await getBusinessController(result);
};
