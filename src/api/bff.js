
const getBusinessListBff = async ({ data, isMobile }) => {
  // { ID, Datetime, Name, IconLink, Type, Link, IsDeleted }
  return data?.map(
    ({ ID, Datetime, Name, IconLink, Type, Link, IsDeleted }) => {
      return {
        backGround: 'bg-cyan-800',
        imgSrc: IconLink || '/images/businessCard/phone.png',
        title: Name || 'Unknown',
        navigateTo: isMobile
          ? '/store?target=product'
          : '/store?target=category',
      };
    },
  );
};

const getProductListBff = async ({ data }) => {
  return data
};

const getCategoryListBff = async ({ data }) => {
  return data?.map(
    ({ ID, BusinessID, Datetime, IconLink, IsDeleted, Name, OrderBy, ParentID, ProfileFormID, Step }) => {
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

export { getBusinessListBff, getCategoryListBff, getProductListBff };

