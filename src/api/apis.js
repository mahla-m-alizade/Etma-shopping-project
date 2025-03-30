import {
  browserCacheBff,
  getAccountBff,
  getAddressBff,
  getBusinessBff,
  getCategoriesBff,
  getDocumentBff,
  getDocumentGroupBff,
  getDocumentRelationBff,
  getDocumentTypeBff,
  getFiltersBff,
  getGeoBff,
  getGroupsBff,
  getProductBff,
  getProductPricingBff,
  getProductsBff,
  getProductSendingMethodBff,
  getSendingMethodBff,
  getSupplyRangeBff,
  getTokenBff,
  handleDocumentBff,
  handleDocumentGroupBff,
  handleDocumentRelationBff,
  handleDocumentTypeBff,
  handleFormBff,
  handleProductBff,
  handleProductPricingBff,
  handleProductSendingMethodBff,
  insertEditAccountBff
} from './bff';
import { post } from './fetch';
import {
  getAccountUrl,
  getAddressUrl,
  getBrowserCacheUrl,
  getBusinessUrl,
  getCategoriesUrl,
  getDocumentGroupUrl,
  getDocumentRelationUrl,
  getDocumentTypeUrl,
  getDocumentUrl,
  getFiltersUrl,
  getGeoUrl,
  getGroupsUrl,
  getPricingUrl,
  getProductSendingMethodUrl,
  getProductsUrl,
  getProductUrl,
  getSendingMethodUrl,
  getSupplyRangeUrl,
  handleAddressUrl,
  handleDocumentGroupUrl,
  handleDocumentRelationUrl,
  handleDocumentTypeUrl,
  handleDocumentUrl,
  handleFormUrl,
  handlePricingUrl,
  handleProductSendingMethodUrl,
  handleProductUrl,
  handleSaveDocumentUrl,
  handleSendMessageUrl,
  handleSupplyRangeUrl,
  insertBrowserCacheUrl,
  insertEditAccountUrl
} from './urls';

const accountToken = 'B81273F4-026B-4AEC-A876-BE8FB8013718';
const appToken = 'FC7501D5-23CC-4BC7-BB6B-93F3A00076D0';
const lnID = 1;
const commonKeys = {
  appToken,
  accountToken,
  actcode: 1,
  lnID
};

// Business Management APIs
export const getBusiness = async ({ businessId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getBusinessUrl}`,
    {
      ...commonKeys,
      BusinessID: businessId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getBusinessBff(result);
};

// Category Management APIs
export const getCategories = async ({ businessId, categoryId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getCategoriesUrl}`,
    {
      ...commonKeys,
      businessID: businessId,
      idSelected: +categoryId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getCategoriesBff(result);
};

// Group Management APIs
export const getGroups = async ({ businessId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getGroupsUrl}`,
    {
      ...commonKeys,
      BusinessID: businessId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getGroupsBff(result);
};

// Filter Management APIs
export const getFilters = async ({ categoryId, productId }) => {
  /*
  act1: category
  act2: products
  ac3: prev selected Values
  */
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getFiltersUrl}`,
    {
      ...commonKeys,
      categoryId,
      productId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getFiltersBff(result);
};

// Form Management APIs
export const handleForm = async ({
  businessId,
  productId,
  id,
  value,
  typeInput
}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleFormUrl}`,
    {
      ...commonKeys,
      formType: 2,
      businessId,
      relationID: productId,
      formDetailID: id,
      selectedValues: value + '',
      FormData: null
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleFormBff(result);
};

// Authentication & Message APIs
export const sendMessage = async ({ PhoneNumber }) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
    {
      ...commonKeys,
      AccountToken: null,
      actcode: 1,
      Mobile: PhoneNumber,
      Message: Msg || 'پیام تستی پیش‌فرض',
      TypeMessage: 1,
      DeviceType: 1,
      IdSelected: null,
      Param: null,
      UserID: null,
      LnID: 1
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleProductSendingMethodBff(result);
};

export const getCode = async ({ PhoneNumber }) => {
  const { accountToken, ...restOfCommonKeys } = commonKeys;

  const requestBody = {
    ...restOfCommonKeys,
    actcode: 2,
    Mobile: PhoneNumber,
    Message: `اتما\ncode:******\nبرای دیگران نفرستید.`,
    TypeMessage: 1,
    DeviceType: 1,
    IdSelected: null,
    Param: null,
    UserID: 0
  };

  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
    requestBody,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleProductSendingMethodBff(result);
};

export const getToken = async ({ PhoneNumber, id, otp }) => {
  const { accountToken, ...restOfCommonKeys } = commonKeys;

  const requestBody = {
    ...restOfCommonKeys,
    actcode: 3,
    Mobile: PhoneNumber,
    Message: 'تست پیامک******',
    TypeMessage: 1,
    DeviceType: 1,
    IdSelected: id,
    Param: otp,
    UserID: 0
  };

  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
    requestBody,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getTokenBff(result);
};

// Product Management APIs
export const getProducts = async ({
  businessId,
  productId,
  categoryId,
  selectedItems,
  minPrice,
  maxPrice,
  search,
  pageIndex,
  pageCount,
  isExist,
  country,
  province,
  city
}) => {
  /*
  act1 => return all products
  act2 => return one product
  {
  statusApproach: product status
  statusSeller: is user Seller
  }
  */
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductsUrl}`,
    {
      ...commonKeys,
      BusinessID: businessId,
      CategoryID: +categoryId,
      SearchArray: selectedItems,
      MinAmount: minPrice,
      MaxAmount: maxPrice,
      Param: search,
      PageSelected: pageIndex,
      PageSize: pageCount,
      ExistStatus: +isExist ? 1 : 0,
      CountryArray: country,
      Province: province,
      CityArray: city,
      productId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getProductsBff(result);
};

export const getProduct = async ({ businessId, productId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductUrl}`,
    {
      ...commonKeys,
      businessId,
      productId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );

  return getProductBff(result);
};

export const handleProduct = async ({
  businessId,
  categoryId,
  productType,
  productName,
  productMemo,
  mainPhotoLink,
  id
}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductUrl}`,
    {
      ...commonKeys,
      businessID: businessId,
      categoryID: categoryId,
      productType,
      productName,
      productMemo,
      mainPhotoLink,
      idSelected: id
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return handleProductBff(result);
};

// Product Pricing Management APIs
export const getProductPricing = async ({ productId, businessId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getPricingUrl}`,
    {
      ...commonKeys,
      ProductId: productId,
      BusinessID: businessId,
      IsDeleted: 0
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return await getProductPricingBff(result);
};

export const handleProductPricing = async ({
  id,
  productId,
  originalPrice,
  price,
  parameters,
  code,
  count,
  businessId,
  memo
}) => {
  /*
  handle depends on typeInput, so if has option give selectId ,otherwise selectedValues
  */
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handlePricingUrl}`,
    {
      ...commonKeys,
      idSelected: id,
      productID: productId,
      orginalPrice: originalPrice,
      price: price,
      arrayParametrID: JSON.stringify(parameters),
      accountProductCode: code,
      count: count,
      businessID: businessId,
      accountMemo: memo
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleProductPricingBff(result);
};

export const deleteProductPricing = async ({ id }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handlePricingUrl}`,
    {
      ...commonKeys,
      isDeleted: 1,
      IdSelected: id,
      actcode: 10
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return result?.[0];
};

// Sending Method Management APIs
export const getSendingMethod = async ({ id, productId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getSendingMethodUrl}`,
    {
      ...commonKeys,
      idSelected: id,
      ProductID: productId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return getSendingMethodBff(result);
};

export const getProductSendingMethod = async ({ id, productId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductSendingMethodUrl}`,
    {
      ...commonKeys,
      ProductId: productId,
      IdSelected: id
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return getProductSendingMethodBff(result);
};

export const handleProductSendingMethod = async ({
  businessId,
  productId,
  addressId,
  sendingMethodId,
  periodSending,
  cost,
  supplyRangeId,
  id
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductSendingMethodUrl}`,
    {
      ...commonKeys,
      productId,
      SourceAddressID: addressId,
      SendingMethodID: sendingMethodId,
      PeriodSending: periodSending,
      Cost: cost,
      SupplyRangeID: supplyRangeId,
      IsDeleted: null,
      IdSelected: id,
      FormData: null,
      BusinessID: businessId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return result?.[0];
};

export const deleteProductSendingMethod = async ({ id }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductSendingMethodUrl}`,
    {
      ...commonKeys,
      actcode: 10,
      IdSelected: id
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return result?.[0];
};

// Supply Range Management APIs
export const getSupplyRange = async ({ id }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getSupplyRangeUrl}`,
    {
      ...commonKeys,
      IdSelected: id
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getSupplyRangeBff(result);
};

export const handleSupplyRange = async ({
  name,
  provincesIds,
  cityIds,
  placeIds,
  id,
  isDeleted
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSupplyRangeUrl}`,
    {
      ...commonKeys,
      Name: name,
      CountryArray: [1],
      ProvinesArray: provincesIds.length ? provincesIds : [0],
      CityArray: cityIds.length ? cityIds : [0],
      PlaceArray: placeIds.length ? placeIds : [0],
      isDeleted,
      IdSelected: id,
      actcode: isDeleted ? 10 : 1
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return result;
};

export const deleteSupplyRange = async ({ id }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSupplyRangeUrl}`,
    {
      ...commonKeys,
      isDeleted: 1,
      IdSelected: id,
      actcode: 10
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return result?.[0];
};

// Location & Address Management APIs
export const getGeo = async ({ actCode, IdSelected, businessId, parentId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getGeoUrl}`,
    {
      ...commonKeys,
      businessId,
      actcode: actCode,
      IdSelected,
      parentId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getGeoBff(result);
};

export const getAddress = async ({ idSelected }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getAddressUrl}`,
    {
      ...commonKeys,
      IdSelected: idSelected
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getAddressBff(result);
};

export const handleAddress = async ({
  title,
  countryId,
  provinceId,
  cityId,
  placeId,
  address,
  additionalAddress,
  zipCode,
  id,
  isDeleted
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleAddressUrl}`,
    {
      ...commonKeys,
      ProductID: null,
      IdSelected: null,
      name: title,
      countryID: countryId,
      provinceID: provinceId,
      cityID: cityId,
      placeID: placeId,
      address,
      additionalAddress,
      zipCode,
      idSelected: id,
      isDeleted
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return result?.[0];
};

// Document Management APIs
export const getDocument = async ({ groupId, relationId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getDocumentUrl}`,
    {
      ...commonKeys,
      actcode: 4,
      GroupId: groupId,
      RelationID: relationId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getDocumentBff(result);
};

export const handleDocument = async ({
  name,
  format,
  groupId = null,
  typeId = null,
  relationId,
  host,
  linkUrl,
  isDeleted = null,
  id = null
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentUrl}`,
    {
      ...commonKeys,
      actcode: 4,
      Name: name,
      Format: format,
      GroupId: groupId,
      TypeID: typeId,
      RelationID: relationId,
      Host: host,
      LinkUrl: linkUrl,
      IsDeleted: isDeleted,
      IdSelected: id
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return handleDocumentBff(result);
};

export const saveDocument = async ({ documentBase64 }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSaveDocumentUrl}`,
    {
      ...commonKeys,
      actcode: 5,
      DocumentBase64: documentBase64
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return result?.[0];
};

export const getDocumentGroup = async ({ groupId = null }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getDocumentGroupUrl}`,
    {
      ...commonKeys,
      GroupId: groupId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getDocumentGroupBff(result);
};

export const handleDocumentGroup = async ({ name, groupId = null, isDeleted = null }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentGroupUrl}`,
    {
      ...commonKeys,
      Name: name,
      GroupID: groupId,
      IsDeleted: isDeleted
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return handleDocumentGroupBff(result);
};

export const getDocumentType = async ({ typeId = null }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getDocumentTypeUrl}`,
    {
      ...commonKeys,
      actcode: 2,
      TypeID: typeId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getDocumentTypeBff(result);
};

export const handleDocumentType = async ({
  name,
  typeId = null,
  multiImportStatus = null,
  format = null,
  isDeleted = null
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentTypeUrl}`,
    {
      ...commonKeys,
      actcode: 2,
      Name: name,
      TypeID: typeId,
      MultiImportStatus: multiImportStatus,
      Format: format,
      IsDeleted: isDeleted
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return handleDocumentTypeBff(result);
};

export const getDocumentRelation = async ({ groupId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getDocumentRelationUrl}`,
    {
      ...commonKeys,
      actcode: 3,
      GroupId: groupId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return getDocumentRelationBff(result);
};

export const handleDocumentRelation = async ({
  groupId,
  typeId,
  isDeleted = null
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleDocumentRelationUrl}`,
    {
      ...commonKeys,
      actcode: 3,
      GroupId: groupId,
      TypeID: typeId,
      IsDeleted: isDeleted
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return handleDocumentRelationBff(result);
};

// Browser Cache Management APIs
export const handleBrowserCache = async ({
  controlId = null,
  method = null,
  data = null,
  id = null
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${insertBrowserCacheUrl}`,
    {
      ...commonKeys,
      actcode: 1,
      ControlID: controlId,
      Method: method,
      Data: data,
      IdSelected: id
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return browserCacheBff(result);
};

export const getBrowserCache = async ({ controlId = null, method = null }) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getBrowserCacheUrl}`,
    {
      ...commonKeys,
      controlId,
      method
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return browserCacheBff(result);
};

// Account Management APIs
export const insertEditAccount = async ({
  name,
  family,
  title,
  mobile,
  nationalCode,
  email,
  birthDate,
  defaultCityId,
  memo,
  formId,
  isDeleted,
  idSelected
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${insertEditAccountUrl}`,
    {
      ...commonKeys,
      Name: name,
      Family: family,
      Title: title,
      Mobile: mobile,
      Nationalcode: nationalCode,
      Email: email,
      BirthDate: birthDate,
      DefaultCityID: defaultCityId,
      Memo: memo,
      FormID: formId,
      IsDeleted: isDeleted,
      IdSelected: idSelected
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return insertEditAccountBff(result);
};

export const getAccount = async ({ param = null }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getAccountUrl}`,
    {
      ...commonKeys,
      Param: param
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getAccountBff(result);
};
