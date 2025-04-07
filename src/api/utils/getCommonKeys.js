export const getCommonKeys = () => {
    let appToken, accountToken;
    if (typeof window !== 'undefined') {
        const tokens = document.cookie
            .split('; ')
            .find(row => row.startsWith('tokens='));
        if (tokens) {
            const [{ appToken: at, accountToken: act }] = JSON.parse(decodeURIComponent(tokens.split('=')[1]));
            appToken = at;
            accountToken = act;
        }
    }

    return {
        appToken: appToken || `${process.env.NEXT_PUBLIC_APP_TOKEN}`,
        accountToken: process.env.NEXT_PUBLIC_NODE_ENV === 'development' ? process.env.NEXT_PUBLIC_ACCOUNT_TOKEN : appToken,
        actcode: 1,
        lnID: 1
    };
}; 