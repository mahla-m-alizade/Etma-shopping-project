
export const getBusinessBff = async (data) => {
  // { ID, Datetime, Name, IconLink, Type, Link, IsDeleted }
  return data?.map(
    ({ ID, Datetime, Name, IconLink, Type, Link, IsDeleted }) => {
      return {
        backGround: 'bg-cyan-800',
        imgSrc: IconLink || '/images/businessCard/phone.png',
        title: Name || 'Unknown',
        navigateTo: Link,
      };
    },
  );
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
  const result = data?.map(
    ({
      ProductMaster,
      ProductParametr,
      SallerDetail,
      GroupDetail
    }) => {
      return {
        ProductMaster: JSON.parse(ProductMaster)[0],
        ProductParameter: JSON.parse(ProductParametr) || [],
        SellerDetail: JSON.parse(SallerDetail),
        groupDetail: JSON.parse(GroupDetail),
      }
    },
  )[0];
  console.log(result)
  return result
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