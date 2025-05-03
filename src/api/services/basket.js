import { AUTH_HEADER, config } from "../configs/constants";
import { browserCacheUrl } from "../configs/urls";
import { getBasketController } from "../controllers/basket";
import {
    createBasketTranslator,
    getBasketTranslator,
    updateBasketTranslator
} from "../translator/basket";
import { post } from "../utils/fetch";
import { getCommonKeys } from "../utils/getCommonKeys";

const getBaskets = async () => {
    const result = await post(
        `${config.API_URL}${browserCacheUrl}`,
        {
            ...getCommonKeys(),
            ...getBasketTranslator()
        },
        {
            ...AUTH_HEADER
        }
    );

    const baskets = getBasketController(result);
    localStorage.setItem('basket', JSON.stringify(await baskets));
};

const getBasket = async ({ productId }) => {
    const basketData = await localStorage.getItem("basket");
    const basketParsedData = await JSON.parse(basketData);
    return { basketParsedData }
};

const postBasket = async (translatorData) => {
    try {
        return await post(
            `${config.API_URL}${browserCacheUrl}`,
            {
                ...getCommonKeys(),
                ...translatorData
            },
            {
                ...AUTH_HEADER
            }
        );
    } catch (error) {
        console.error("Basket API error:", error);
        throw error;
    }
};

const handleBasket = async ({ id: productId, count, product, ...params }) => {
    try {
        const { basketParsedData } = await getBasket({ productId });

        let isExisting = false;
        const { ID: id, data } = basketParsedData?.filter(item => item.data.id === 3)[0]

        const translatorData = id
            ? updateBasketTranslator({ id, count, product: data })
            : createBasketTranslator({ product: data });

        const result = await postBasket(translatorData);

        return result;
    } catch (error) {
        console.error("Error handling basket:", error);
        throw error;
    }
};

export { getBasket, getBaskets, handleBasket };
