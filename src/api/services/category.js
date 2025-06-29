import { getCategoriesController } from "../controllers/category";
import { AUTH_HEADER, config } from "../utils/constants";
import { post } from "../utils/fetch";
import { getCommonKeys } from "../utils/getCommonKeys";
import { getCategoriesUrl } from "../utils/urls";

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

    console.log(result);
    return getCategoriesController(result);
};