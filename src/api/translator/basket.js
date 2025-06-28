import { getOrCreateControlID } from "@/utils/utils";

export const getBasketTranslator = () => {
    return {
        actcode: 3,
        idSelected: null,
        controlID: getOrCreateControlID(),
        method: "basket"
    }
};

export const createBasketTranslator = ({ product }) => {
    return {
        actcode: 1,
        idSelected: null,
        controlID: getOrCreateControlID(),
        method: "basket",
        Data: {
            ...product,
            count: 1
        }
    }
};

export const updateBasketTranslator = ({ id, count, product }) => {
    return {
        actcode: 1,
        idSelected: id,
        controlID: getOrCreateControlID(),
        method: "basket",
        data: {
            ...product,
            count: count
        }
    }
};