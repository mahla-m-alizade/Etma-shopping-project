
export const getBasketController = async ({ result }) => {
    if (!result) return [];
    const data = Array.isArray(result) ? result : [result];
    return data.map(({
        AccountToken,
        AppToken,
        ControlID,
        Data,
        Datetime,
        ID,
        IsDeleted,
        Method
    }) => ({
        accountToken: AccountToken,
        appToken: AppToken,
        controlID: ControlID,
        data: JSON.parse(Data),
        datetime: Datetime,
        id: ID,
        isDeleted: IsDeleted,
        method: Method
    }));
};

export const getBasketByIdController = async (data) => {
    if (!data?.result) return null;
    return Array.isArray(data.result) ? data.result[0] : data.result;
};

export const createBasketController = async (data) => {
    if (!data?.result) return null;
    return Array.isArray(data.result) ? data.result[0] : data.result;
};

export const updateBasketController = async (data) => {
    if (!data?.result) return null;
    return Array.isArray(data.result) ? data.result[0] : data.result;
};

export const deleteBasketController = async (data) => {
    if (!data?.result) return null;
    return Array.isArray(data.result) ? data.result[0] : data.result;
};