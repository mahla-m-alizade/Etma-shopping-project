
export const getBusinessListBff = async (data) => {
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

export const getProductListBff = async (data) => {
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

export const getCategoryListBff = async (data) => {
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
export const getProductParameterBff = async (data) => {
  return data
};

