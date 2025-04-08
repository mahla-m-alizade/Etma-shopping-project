export const getBasketTranslator = () => {
    return {
        actcode: 1,
        idSelected: null,
        controlID: Math.random().toString(36).substring(2) + Date.now().toString(36),
        method: "basket"
    }
};

export const getBasketTranslatorById = ({ id }) => {
    return {
        actcode: 1,
        idSelected: id,
        controlID: Math.random().toString(36).substring(2) + Date.now().toString(36),
        method: "basket"
    }
};

export const createBasketTranslator = ({ name, price, count, productId, description, picture }) => {
    return {
        actcode: 1,
        idSelected: null,
        controlID: Math.random().toString(36).substring(2) + Date.now().toString(36),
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
        controlID: Math.random().toString(36).substring(2) + Date.now().toString(36),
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
        controlID: Math.random().toString(36).substring(2) + Date.now().toString(36),
        method: "basket"
    }
};

