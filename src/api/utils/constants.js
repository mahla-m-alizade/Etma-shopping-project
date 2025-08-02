<<<<<<< HEAD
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

export const AUTH_HEADER = {
    Authorization: `${config.AUTH_TOKEN}`
=======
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

export const AUTH_HEADER = {
    Authorization: `${config.AUTH_TOKEN}`
>>>>>>> cc2f1a1 (first commit-first branch)
};