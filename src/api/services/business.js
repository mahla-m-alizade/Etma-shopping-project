import { getBusinessController } from "../controllers/business";
import { authHeader, config } from "../utils/constants";
import { post } from "../utils/fetch";
import { getCommonKeys } from "../utils/getCommonKeys";
import { getBusinessUrl } from "../utils/urls";

// Business Management APIs
export const getBusiness = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getBusinessUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...authHeader
        }
    );


    return await getBusinessController(result);
};
