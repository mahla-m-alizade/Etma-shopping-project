export const getProductController = async (data) => {
    console.log('data getProductController ======>', data);

    if (!data) return null;

    const dataArray = Array.isArray(data) ? data : [data];

    const parsedData = dataArray.map(
        ({ ProductMaster, ProductParametr, SallerDetail, GroupDetail }) => {
            return {
                productMaster: ProductMaster ? JSON.parse(ProductMaster)[0] : null,
                productParameter: ProductParametr
                    ? JSON.parse(ProductParametr) || []
                    : null,
                sellerDetail: SallerDetail ? JSON.parse(SallerDetail) : null,
                groupDetail: GroupDetail ? JSON.parse(GroupDetail) : null
            };
        }
    )[0];
    return parsedData;
};

export const getProductsController = async (data) => {


    return data?.map(
        ({
            ID,
            Datetime,
            Name,
            StatusApproval,
            StatusApprovalName,
            ProductType,
            BusinessID,
            CategoryIDLevel1,
            CategoryIDLevel2,
            CategoryIDLevel3,
            Memo,
            ArrayParametrID,
            ArrayParametrValue,
            AccountSubmitID,
            MainPhotoLink,
            PriceMemu,
            DiscountMemu,
            IsDeleted,
            StatusSeller
        }) => ({
            id: ID,
            dateTime: Datetime,
            name: Name,
            statusApproval: StatusApproval,
            productType: ProductType,
            businessID: BusinessID,
            categoryIDLevel1: CategoryIDLevel1,
            categoryIDLevel2: CategoryIDLevel2,
            categoryIDLevel3: CategoryIDLevel3,
            memo: Memo,
            arrayParameterID: ArrayParametrID,
            arrayParameterValue: ArrayParametrValue,
            accountSubmitID: AccountSubmitID,
            mainPhoto: MainPhotoLink,
            price: PriceMemu,
            discount: DiscountMemu,
            statusApprovalName: StatusApprovalName,
            isDeleted: IsDeleted,
            statusSeller: StatusSeller
        })
    );
};

export const handleProductController = async (data) => {
    return data?.result[0];
};

export const getProductPricingController = (result) => result?.[0];

export const handleProductPricingController = (result) => result?.[0];

export const getSendingMethodController = async (data) => {
    return data?.map(
        ({ ID, ApplicationID, Name, LimitationCategoryArray, IsDeleted }) => ({
            id: ID,
            applicationID: ApplicationID,
            title: Name,
            limitationCategoryArray: LimitationCategoryArray,
            isDeleted: IsDeleted
        })
    );
};

export const getProductSendingMethodController = async (data) => {
    return data?.map(
        ({
            ID,
            Datetime,
            ProductId,
            AccountToken,
            SourceAddressID,
            SourceAddressName,
            SendingMethodID,
            SendingMethodName,
            SupplyRangeID,
            SupplyRangeName,
            PeriodSending,
            Cost,
            IsDeleted
        }) => ({
            id: ID,
            datetime: Datetime,
            productId: ProductId,
            addressId: SourceAddressID,
            addressName: SourceAddressName,
            sendingMethodId: SendingMethodID,
            sendingMethodName: SendingMethodName,
            supplyRangeId: SupplyRangeID,
            supplyRangeName: SupplyRangeName,
            periodSending: PeriodSending,
            cost: Cost,
            isDeleted: IsDeleted
        })
    );
};

export const handleProductSendingMethodController = async (data) => {
    return data?.result[0];
};
