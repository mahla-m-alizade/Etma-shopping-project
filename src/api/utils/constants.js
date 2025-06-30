export const messages = {
    successfulLogin: 'ورود موفقیت‌آمیز بود',
    successfulMessage: 'پیام تستی پیش‌فرض',
    getCode: `اتما\ncode:******\nبرای دیگران نفرستید.`,
    getToken: 'تست پیامک******'
};

export const config = {
    API_URL: process.env.NEXT_PUBLIC_API_URL,
    AUTH_TOKEN: process.env.NEXT_PUBLIC_API_AUTH_TOKEN
};

export const authHeader = {
    Authorization: `${config.AUTH_TOKEN}`
};

export const staticValues = {
    businessId: '4',
    categoryId: '24',
    productId: '14'
};

export const isDevelopment = () => {
    return process.env.NODE_ENV === 'development';
};

export const getStaticValue = (key) => {
    return staticValues[key] || '';
}; 