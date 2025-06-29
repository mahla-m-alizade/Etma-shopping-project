export const businessIdCreator = (id) => {
    // TODO: develop mode
    const businessId =
        process.env.NODE_ENV === 'development'
            ? process.env.NEXT_PUBLIC_BUSINESS_ID || id
            : id;
    return businessId;
}

export const devCategoryCreator = (id) => {
    // TODO: develop mode
    const categoryId =
        process.env.NODE_ENV === 'development'
            ? process.env.NEXT_PUBLIC_CATEGORY_ID || id
            : id;
    return categoryId;
}

export const devProductIdCreator = (id) => {
    // TODO: develop mode
    const productId =
        process.env.NODE_ENV === 'development'
            ? process.env.NEXT_PUBLIC_PRODUCT_ID || id
            : id;
    return productId;
}