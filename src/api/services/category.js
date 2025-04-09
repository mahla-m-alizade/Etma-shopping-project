import { getCategoriesController } from "../controllers/category";

// Category Management APIs
export const getCategories = async ({ ...params }) => {
    const result = await post(
        `${config.API_URL}${getCategoriesUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    console.log(result)

    return getCategoriesController(result);
};