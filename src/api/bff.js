// Business Management BFFs
export const getBusinessBff = async (data) => {
  return data?.map(({ Name, IconLink, Link, Type, Datetime, ID }) => {
    return {
      backGround: 'bg-primary',
      imgSrc: IconLink || '/images/businessCard/phone.png',
      title: Name || 'Unknown',
      navigateTo: Link,
      dateTime: Datetime,
      id: ID,
      name: Name,
      type: Type
    };
  });
};

// Category Management BFFs
export const getCategoriesBff = async (data) => {
  const categoryData = data?.map(
    ({
      ID,
      BusinessID,
      Datetime,
      IconLink,
      IsDeleted,
      Name,
      OrderBy,
      ParentID,
      ProfileFormID,
      Step
    }) => ({
      id: ID,
      businessId: BusinessID,
      iconLink: IconLink,
      title: Name,
      orderBy: OrderBy,
      parentId: ParentID,
      profileFormId: ProfileFormID,
      step: Step
    })
  );

  return categoryData;
};

// Group Management BFFs
export const getGroupsBff = async (data) => {
  return data.map(({ GroupDetail }) => {
    return {
      groupDetail: JSON.parse(GroupDetail) || []
    };
  })[0].groupDetail;
};

// Filter Management BFFs
export const getFiltersBff = async (data) => {
  const filterData = data.map(
    ({
      ID,
      Title,
      SetDetail,
      SelectableValues,
      TypeInput,
      EffectiveInPrice
    }) => ({
      id: ID,
      title: Title || 'عنوان پیدا نشد',
      effectiveInPrice: EffectiveInPrice || false,
      selectableValues: JSON.parse(SelectableValues),
      items: JSON.parse(SetDetail)?.map(({ Name, ID }) => ({
        title: Name,
        id: ID
      })),
      typeInput: TypeInput || 'default'
    })
  );

  return filterData;
};

// Form Management BFFs
export const handleFormBff = async (data) => {
  return data.result?.[0];
};

// Authentication & Message BFFs
export const getTokenBff = async (data) => {
  return data;
};

// Product Management BFFs
export const getProductsBff = async (data) => {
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

export const getProductBff = async (data) => {
  const parsedData = data?.map(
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

export const handleProductBff = async (data) => {
  return data?.result[0];
};

// Product Pricing Management BFFs
export const handleProductPricingBff = async (data) => {
  return data?.result[0];
};

export const getProductPricingBff = async (data) => {
  return data;
};

// Sending Method Management BFFs
export const getSendingMethodBff = async (data) => {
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

export const getProductSendingMethodBff = async (data) => {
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
      accountToken: AccountToken,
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

export const handleProductSendingMethodBff = async (data) => {
  return data?.result[0];
};

// Supply Range Management BFFs
export const getSupplyRangeBff = (data) => {
  const cleanArrayName = (value) => {
    if (typeof value !== 'string' || !value.startsWith('[')) return value;
    return value
      .replace(/^\[|\]$/g, '')
      .replace(/"/g, '')
      .split(',')
      .join(', ');
  };

  const supplyRangeData = data?.map(
    ({
      ID,
      Datetime,
      Name,
      IsDeleted,
      CountryArray = [],
      CountryArrayName = '',
      ProvinceArray = [],
      ProvinceArrayName = '',
      CityArray = [],
      CityArrayName = '',
      PlaceArray = [],
      PlaceArrayName = '',
      AccountToken
    }) => ({
      id: ID,
      dateTime: Datetime,
      title: Name,
      isDeleted: IsDeleted,
      countryArray: JSON.parse(CountryArray),
      countryArrayName: cleanArrayName(CountryArrayName),
      provinceArray: JSON.parse(ProvinceArray),
      provinceArrayName: cleanArrayName(ProvinceArrayName),
      cityArray: JSON.parse(CityArray),
      cityArrayName: cleanArrayName(CityArrayName),
      placeArray: JSON.parse(PlaceArray),
      placeArrayName: cleanArrayName(PlaceArrayName),
      accountToken: AccountToken
    })
  );

  return supplyRangeData;
};

export const handleSupplyRangeBff = async (data) => {
  return data?.result[0];
};

// Location & Address Management BFFs
export const getGeoBff = async (data) => {
  return data?.map(
    ({
      ID,
      Name,
      ParentID,
      Level,
      IsDeleted,
      CountryArray = [],
      CountryArrayName = '',
      ProvinceArray = [],
      ProvinceArrayName = '',
      CityArray = [],
      CityArrayName = '',
      PlaceArray = [],
      PlaceArrayName = ''
    }) => ({
      id: ID,
      title: Name,
      parentId: ParentID,
      level: Level,
      isDeleted: IsDeleted,
      countryArray: JSON.parse(CountryArray),
      countryArrayName: cleanArrayName(CountryArrayName),
      provinceArray: JSON.parse(ProvinceArray),
      provinceArrayName: cleanArrayName(ProvinceArrayName),
      cityArray: JSON.parse(CityArray),
      cityArrayName: cleanArrayName(CityArrayName),
      placeArray: JSON.parse(PlaceArray),
      placeArrayName: cleanArrayName(PlaceArrayName)
    })
  );
};

export const getAddressBff = async (data) => {
  return data?.map(
    ({
      ID,
      Datetime,
      Name,
      CountryID,
      CountryName,
      ProvinceID,
      ProvinceName,
      CityID,
      CityName,
      PlaceID,
      PlaceName,
      Address,
      AdditionalAddress,
      ZipCode,
      IsDeleted
    }) => ({
      id: ID,
      dateTime: Datetime,
      title: Name,
      countryId: CountryID,
      countryName: CountryName,
      provinceId: ProvinceID,
      provinceName: ProvinceName,
      cityId: CityID,
      cityName: CityName,
      placeId: PlaceID,
      placeName: PlaceName,
      address: Address,
      additionalAddress: AdditionalAddress,
      zipCode: ZipCode,
      isDeleted: IsDeleted
    })
  );
};

// Document Management BFFs
export const getDocumentBff = async (data) => {
  return data?.map(
    ({
      ID,
      Datetime,
      Name,
      Format,
      GroupID,
      GroupName,
      TypeID,
      TypeName,
      RelationID,
      Host,
      LinkUrl,
      IsDeleted
    }) => ({
      id: ID,
      dateTime: Datetime,
      name: Name,
      format: Format,
      groupId: GroupID,
      groupName: GroupName,
      typeId: TypeID,
      typeName: TypeName,
      relationId: RelationID,
      host: Host,
      linkUrl: LinkUrl,
      isDeleted: IsDeleted
    })
  );
};

export const handleDocumentBff = async (data) => {
  return data?.result[0];
};

export const getDocumentGroupBff = async (data) => {
  return data?.map(
    ({ ID, Datetime, Name, IsDeleted }) => ({
      id: ID,
      dateTime: Datetime,
      title: Name,
      isDeleted: IsDeleted
    })
  );
};

export const handleDocumentGroupBff = async (data) => {
  return data?.result[0];
};

export const getDocumentTypeBff = async (data) => {
  return data?.map(
    ({ ID, Datetime, Name, MultiImportStatus, Format, IsDeleted }) => ({
      id: ID,
      dateTime: Datetime,
      title: Name,
      multiImportStatus: MultiImportStatus,
      format: Format,
      isDeleted: IsDeleted
    })
  );
};

export const handleDocumentTypeBff = async (data) => {
  return data?.result[0];
};

export const getDocumentRelationBff = async (data) => {
  return data?.map(
    ({ ID, Datetime, GroupID, GroupName, TypeID, TypeName, IsDeleted }) => ({
      id: ID,
      dateTime: Datetime,
      groupId: GroupID,
      groupName: GroupName,
      typeId: TypeID,
      typeName: TypeName,
      isDeleted: IsDeleted
    })
  );
};

export const handleDocumentRelationBff = async (data) => {
  return data?.result[0];
};

// Browser Cache Management BFFs
export const browserCacheBff = async (data) => {
  return data;
};

// Account Management BFFs
export const insertEditAccountBff = async (data) => {
  return data?.result?.[0];
};

export const getAccountBff = async (data) => {
  return data?.result?.map(({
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
    FormID,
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
    memo: Memo,
    formId: FormID,
    isDeleted: IsDeleted
  }));
};
