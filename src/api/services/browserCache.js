import { AUTH_HEADER, config } from '../configs/constants';
import { browserCacheUrl } from '../configs/urls';
import { browserCacheController } from '../controllers/browserCache';
import { post } from '../utils/fetch';
import { getCommonKeys } from '../utils/getCommonKeys';

export const handleBrowserCache = async ({
    ...params
}) => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return browserCacheController(result);
};

export const getBrowserCache = async ({ ...params }) => {
    const { result } = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...params
        },
        {
            ...AUTH_HEADER
        }
    );

    return browserCacheController(result);
}; 