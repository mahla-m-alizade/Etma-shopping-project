import { getOrCreateControlID } from "@/utils/utils";

export const getBasketTranslator = () => {
    return {
        actcode: 3,
        idSelected: null,
        controlID: getOrCreateControlID(),
        method: "basket"
    }
};

export const getBasketTranslatorById = ({ id }) => {
    return {
        actcode: 1,
        idSelected: id,
        controlID: getOrCreateControlID(),
        method: "basket"
    }
};

export const createBasketTranslator = ({ name, price, count, productId, description, picture }) => {
    return {
        actcode: 1,
        idSelected: null,
        controlID: getOrCreateControlID(),
        method: "basket",
        Data: {
            productId,
            name,
            price,
            count,
            description,
            picture
        }
    }
};

export const updateBasketTranslator = ({ name, price, count, productId, id, description, picture }) => {
    return {
        actcode: 1,
        idSelected: id,
        controlID: getOrCreateControlID(),
        method: "basket",
        Data: {
            productId,
            name,
            price,
            count,
            description,
            picture
        }
    }
};

export const deleteBasketTranslator = ({ id }) => {
    return {
        actcode: 1,
        idSelected: id,
        controlID: getOrCreateControlID(),
        method: "basket"
    }
};

