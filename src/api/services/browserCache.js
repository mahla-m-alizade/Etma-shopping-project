import { browserCacheBff } from '../controller/browserCache';
import { post } from '../fetch';
import { browserCacheUrl } from '../routes/urls';
import { getCommonKeys } from '../utils';

export const handleBrowserCache = async ({
    controlId = null,
    method = null,
    data = null,
    id = null
}) => {
    const result = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            controlId,
            method,
            data,
            id
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return browserCacheBff(result);
};

export const getBrowserCache = async ({ controlId = null, method = null }) => {
    const { result } = await post(
        `${process.env.NEXT_PUBLIC_API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            controlId,
            method
        },
        {
            Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
        }
    );

    return browserCacheBff(result);
}; 