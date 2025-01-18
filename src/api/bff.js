export const getBusinessBff = async (data) => {
  // { ID, Datetime, Name, IconLink, Type, Link, IsDeleted }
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

export const getCategoriesBff = async (data) => {
  return data?.map(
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
    }) => {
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
      };
    }
  );
};

export const getGroupsBff = async (data) => {
  return data.map(({ GroupDetail }) => {
    return {
      groupDetail: JSON.parse(GroupDetail) || []
    };
  })[0].groupDetail;
};

export const getFiltersBff = async (data) => {
  return data?.map(({ ID, Title, SetDetail, SelectableValues, TypeInput }) => {
    return {
      id: ID,
      title: Title || 'عنوان پیدا نشد',
      selectableValues: JSON.parse(SelectableValues) || [],
      setDetail: JSON.parse(SetDetail) || [],
      typeInput: TypeInput,
      categories: [CategoryIDLevel1, CategoryIDLevel2, CategoryIDLevel3]
    };
  });
};

export const handleFormBff = async (data) => {
  return data;
};

export const handleLoginBff = async (data) => {
  return data;
};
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
      discount: DiscountMemu, // Mapped DiscountMemu to discount
      statusApprovalName: StatusApprovalName,
      isDeleted: IsDeleted,
      statusSeller: StatusSeller
    })
  );
};

export const getProductBff = async (data) => {
  return data?.map(
    ({ ProductMaster, ProductParametr, SallerDetail, GroupDetail }) => {
      return {
        productMaster: JSON.parse(ProductMaster)[0],
        productParameter: JSON.parse(ProductParametr) || [],
        sellerDetail: JSON.parse(SallerDetail),
        groupDetail: JSON.parse(GroupDetail)
      };
    }
  )[0];
};

export const handleProductBff = async (data) => {
  return data;
};

export const handleProductPricingBff = async (data) => {
  return data;
};

export const getProductPricingBff = async (data) => {
  return data;
};

export const getProductSendingMethodBff = async (data) => {
  return data;
};

export const handleProductSendingMethodBff = async (data) => {
  return data;
};

export const getSupplyRangeBff = (data) => {
  return data?.map(
    ({
      ID,
      Datetime,
      Name,
      IsDeleted,
      CountryArray,
      CountryArrayName,
      ProvinceArray,
      ProvinceArrayName,
      CityArray,
      CityArrayName,
      PlaceArray,
      PlaceArrayName,
      AccountToken
    }) => {
      return {
        id: ID,
        dateTime: Datetime,
        name: Name,
        isDeleted: IsDeleted,
        countryArray: CountryArray,
        countryArrayName: CountryArrayName.startsWith('[')
          ? CountryArrayName.replace(/^\[|\]$/g, '')
            .replace(/"/g, '')
            .split(',')
            .join(', ')
          : CountryArrayName,
        provinceArray: ProvinceArray,
        provinceArrayName: ProvinceArrayName.startsWith('[')
          ? ProvinceArrayName.replace(/^\[|\]$/g, '')
            .replace(/"/g, '')
            .split(',')
            .join(', ')
          : ProvinceArrayName,
        cityArray: CityArray,
        cityArrayName: CityArrayName.startsWith('[')
          ? CityArrayName.replace(/^\[|\]$/g, '')
            .replace(/"/g, '')
            .split(',')
            .join(', ')
          : CityArrayName,
        placeArray: PlaceArray,
        placeArrayName: PlaceArrayName.startsWith('[')
          ? PlaceArrayName.replace(/^\[|\]$/g, '')
            .replace(/"/g, '')
            .split(',')
            .join(', ')
          : PlaceArrayName,
        accountToken: AccountToken
      };
    }
  );
};

export const handleProductSupplyRangeBff = async (data) => {
  return data;
};

export const getGeoBff = async (data) => {
  return data?.map(
    ({ ID, Datetime, IsDeleted, CountryID, Name, Tel_prefix }) => {
      return {
        id: ID,
        dateTime: Datetime,
        isDeleted: IsDeleted,
        name: Name,
        countryID: CountryID,
        telPrefix: Tel_prefix
      };
    }
  );
};

export const getAddressBff = async (data) => {
  return data?.map(
    ({
      ID,
      Datetime,
      AccountToken,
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
    }) => {
      return {
        id: ID,
        dateTime: Datetime,
        accountToken: AccountToken,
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
      };
    }
  );
};

export const handleAddressBff = async (data) => {
  return data;
};
