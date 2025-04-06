// Business Management APIs
export const getBusiness = async ({ businessId }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${getBusinessUrl}`,
        {
            ...getCommonKeys(),
            BusinessID: businessId
        },
        { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
    );
    return getBusinessBff(result);
};
