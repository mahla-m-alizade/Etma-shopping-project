// Category Management APIs
export const getCategories = async ({ businessId, categoryId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getCategoriesUrl}`,
        {
            ...getCommonKeys(),
            businessId,
            categoryId
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return getCategoriesBff(result);
};