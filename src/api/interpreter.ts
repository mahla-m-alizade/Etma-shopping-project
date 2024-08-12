const getBusinessListBff = async (data: any, isMobile: any) => {
  console.log(data);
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

const getProductListBff = async (data: any) => {
  return data;
};

const getCategoryListBff = async (data: any) => {
  return data;
};

export { getBusinessListBff, getCategoryListBff, getProductListBff };
