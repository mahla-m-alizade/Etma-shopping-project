export const getAccountController = async (data) => {
    return data?.map(({
        ID,
        Name,
        Family,
        Title,
        Mobile,
        Nationalcode,
        Email,
        BirthDate,
        DefaultCityID,
        Memo,
        IsDeleted
    }) => ({
        id: ID,
        name: Name,
        family: Family,
        title: Title,
        mobile: Mobile,
        nationalCode: Nationalcode,
        email: Email,
        birthDate: BirthDate,
        defaultCityId: DefaultCityID,
        memo: Memo
    }));
};


export const handleAccountController = async (data) => {    
    return data?.result?.[0];
};