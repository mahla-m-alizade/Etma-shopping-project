import { AUTH_HEADER, config } from "../configs/constants";
import { getCategoriesUrl } from "../configs/urls";
import { getCategoriesController } from "../controllers/category";
import { post } from "../utils/fetch";
import { getCommonKeys } from "../utils/getCommonKeys";


// Category Management APIs
export const getCategories = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${getCategoriesUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return getCategoriesController(result);
};