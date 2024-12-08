export const getBusinessBff = async (data) => {
  // { ID, Datetime, Name, IconLink, Type, Link, IsDeleted }
  return data?.map(
    ({ Name, IconLink, Link, Type, Datetime, ID }) => {
      return {
        backGround: 'bg-cyan-800',
        imgSrc: IconLink || '/images/businessCard/phone.png',
        title: Name || 'Unknown',
        navigateTo: Link,
        dateTime: Datetime,
        id: ID,
        name: Name,
        type: Type
      };
    },
  );
};

export const getCategoriesBff = async (data) => {
  return data?.map(
    ({ ID,
      BusinessID,
      Datetime,
      IconLink,
      IsDeleted,
      Name,
      OrderBy,
      ParentID,
      ProfileFormID,
      Step }) => {
      return {
        id: ID,
        businessId: BusinessID,
        dateTime: Datetime,
        iconLink: IconLink,
        isDeleted: IsDeleted,
        title: Name,
        orderBy: OrderBy,
        parentId: ParentID,
        profileFormId: ProfileFormID,
        step: Step
      }
    },
  );
};

export const getGroupsBff = async (data) => {
  return data.map(({ GroupDetail }) => {
    return {
      groupDetail: JSON.parse(GroupDetail) || []
    }
  })[0].groupDetail
};

export const getFiltersBff = async (data) => {
  return data?.map(
    ({ ID, Title, SetDetail, SelectableValues, TypeInput }) => {
      return {
        id: ID,
        title: Title || 'عنوان پیدا نشد',
        selectableValues: JSON.parse(SelectableValues) || [],
        setDetail: JSON.parse(SetDetail) || [],
        typeInput: TypeInput,
      }
    },
  );
};

export const getFilterBff = async (data) => {
  return data?.map(({
    ID,
    Title,
    FormID,
    TypeInput,
    SelectableValues,
    DefaultValue,
    MaskValue,
    EffectiveInPrice,
    IsNecessary,
    SetDetail,
    SelectedValues,
    IsDeleted,
  }) => ({
    ID: ID,
    title: Title,
    formID: FormID,
    typeInput: TypeInput,
    selectableValues: SelectableValues ? JSON.parse(SelectableValues) : [],
    defaultValue: DefaultValue,
    maskValue: MaskValue,
    effectiveInPrice: EffectiveInPrice,
    isNecessary: IsNecessary,
    selectedValues: SelectedValues ? JSON.parse(SelectedValues) : [],
    isDeleted: IsDeleted,
    items: SetDetail ? JSON.parse(SetDetail)?.map(({
      ID,
      Datetime,
      Name,
      BusinessID,
      MasterID,
      IsDeleted
    }) => ({
      ID: ID,
      datetime: Datetime,
      title: Name,
      businessID: BusinessID,
      masterID: MasterID,
      isDeleted: IsDeleted
    })) : [{
      ID: 0,
      datetime: null,
      title: 'آیتمی وجود ندارد',
      businessID: null,
      masterID: null,
      isDeleted: false
    }]
  }));
};

export const handleFormBff = async (data) => {
  return data
};

export const handleLoginBff = async (data) => {
  return data
};

export const getProductsBff = async (data) => {
  return data?.map(
    ({
      ID,
      Datetime,
      Name,
      StatusApproval,
      ProductType,
      BusinessID,
      AccountCreatorID,
      CategoryIDLevel1,
      CategoryIDLevel2,
      CategoryIDLevel3,
      Memo,
      ArrayParametrID,
      ArrayParametrValue,
      AccountSubmitID,
      MainPhotoLink,
      PriceMemu,
      IsDeleted }) => {
      return {
        id: ID,
        dateTime: Datetime,
        name: Name,
        statusApproval: StatusApproval,
        productType: ProductType,
        businessID: BusinessID,
        accountCreatorID: AccountCreatorID,
        categoryIDLevel1: CategoryIDLevel1,
        categoryIDLevel2: CategoryIDLevel2,
        categoryIDLevel3: CategoryIDLevel3,
        memo: Memo,
        arrayParameterID: ArrayParametrID,
        arrayParameterValue: ArrayParametrValue,
        accountSubmitID: AccountSubmitID,
        mainPhoto: MainPhotoLink,
        price: PriceMemu,
        isDeleted: IsDeleted
      }
    },
  );
};

export const getProductBff = async (data) => {
  return data?.map(
    ({
      ProductMaster,
      ProductParametr,
      SallerDetail,
      GroupDetail
    }) => {
      return {
        productMaster: JSON.parse(ProductMaster)[0],
        productParameter: JSON.parse(ProductParametr) || [],
        sellerDetail: JSON.parse(SallerDetail),
        groupDetail: JSON.parse(GroupDetail),
      }
    },
  )[0];
};

export const handleProductBff = async (data) => {
  return data
};

export const handleProductPricingBff = async (data) => {
  return data
};

export const getProductPricingBff = async (data) => {
  return data
};

export const getProductSendingMethodBff = async (data) => {
  return data;
};

export const handleProductSendingMethodBff = async (data) => {
  return data;
};

export const getProductSupplyRangeBff = async (data) => {
  return data;
};

export const handleProductSupplyRangeBff = async (data) => {
  return data;
};

export const getGeoBff = async (data) => {
  return data?.map(
    ({
      ID,
      Datetime,
      IsDeleted,
      CountryID,
      Name,
      Tel_prefix
    }) => {
      return {
        id: ID,
        dateTime: Datetime,
        isDeleted: IsDeleted,
        name: Name,
        countryID: CountryID,
        telPrefix: Tel_prefix,
      }
    },
  );
};

export const getAddressBff = async (data) => {
  return data;
};

export const handleAddressBff = async (data) => {
  return data;
};