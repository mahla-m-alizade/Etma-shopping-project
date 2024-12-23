import {
  getBusinessBff,
  getCategoriesBff,
  getFiltersBff,
  getGeoBff,
  getGroupsBff,
  getProductBff,
  getProductPricingBff,
  getProductsBff,
  handleLoginBff,
  handleProductBff,
  handleProductPricingBff
} from './bff';
import { post } from './fetch';
import {
  getBusinessUrl,
  getCategoriesUrl,
  getFiltersUrl,
  getGeoUrl,
  getGroupsUrl,
  getProductPricingUrl,
  getProductSupplyRangeUrl,
  getProductsUrl,
  getProductUrl,
  handleProductUrl,
  handleSendMessageUrl
} from './urls';

const AppToken = 'FC7501D5-23CC-4BC7-BB6B-93F3A00076D0';
const AccountToken = 'B81273F4-026B-4AEC-A876-BE8FB8013718';
const LnID = 1;
const commonKeys = {
  AppToken,
  actcode: 1,
  LnID,
};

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

export const getCategories = async ({ businessId, CategoryId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getCategoriesUrl}`,
    {
      ...commonKeys,
      BusinessID: businessId,
      CategoryID: CategoryId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getCategoriesBff(result);
};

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

export const getFilters = async ({ categoryId, productId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getFiltersUrl}`,
    {
      ...commonKeys,
      CategoryID: categoryId,
      ProductID: productId,
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return await getFiltersBff(result);
};

export const handleForm = async ({ businessId }) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleFormUrl}`,
    {
      ...commonKeys,
      AccountToken,
      BusinessID: businessId,
      FormData: null,
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleFormBff(result);
};

export const handleLogin = async ({ userId, typeMessage, deviceType }) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
    {
      ...commonKeys,
      UserID: userId || 0,
      TypeMessage: typeMessage || 1,
      DeviceType: deviceType || 1,
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleLoginBff(result);
};

export const getProducts = async (data) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductsUrl}`,
    {
      ...commonKeys,
      ...data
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
      BusinessID: businessId,
      ProductId: productId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );

  return getProductBff(result);
};

export const handleProduct = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductUrl}`,
    {
      ...commonKeys,
      AccountToken,
      ...data
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return handleProductBff(result);
};

export const getProductPricing = async (data = {}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductPricingUrl}`,
    {
      ...commonKeys,
      AccountToken,
      IsDeleted: 0,
      Actcode: 1,
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return await getProductPricingBff(result);
};

export const handleProductPricing = async (data = {}) => {
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductPricingUrl}`,
    {
      ...commonKeys,
      AccountToken,
      Actcode: 1,
      FormData: null,
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleProductPricingBff(result);
};

export const getProductSendingMethod = async ({ name, countryID, provinceID, cityID, placeID,
  address, additionalAddress, zipCode, isDeleted,
  idSelected }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductSendingMethodUrl}`,
    {
      ...commonKeys,
      AccountToken,
      Name: name,
      CountryID: countryID,
      ProvinceID: provinceID,
      CityID: cityID,
      PlaceID: placeID,
      Address: address,
      AdditionalAddress: additionalAddress,
      ZipCode: zipCode,
      IsDeleted: isDeleted,
      IdSelected: idSelected,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const handleProductSendingMethod = async ({ businessId, productId, sourceAddressID, sendingMethodID, periodSending, cost, supplyRangeID, isDeleted, formData }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductSendingMethodUrl}`,
    {
      ...commonKeys,
      AccountToken,
      BusinessID: businessId,
      ProductId: productId,
      SourceAddressID: sourceAddressID,
      SendingMethodID: sendingMethodID,
      PeriodSending: periodSending,
      Cost: cost,
      SupplyRangeID: supplyRangeID,
      IsDeleted: isDeleted,
      FormData: formData,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const getProductSupplyRange = async ({
  name, provinesArray, cityArray, paceArray, isDeleted, idSelected, }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getProductSupplyRangeUrl}`,
    {
      ...commonKeys,
      AccountToken,
      Name: name,
      ProvinesArray: provinesArray,
      CityArray: cityArray,
      PlaceArray: paceArray,
      IsDeleted: isDeleted,
      IdSelected: idSelected,
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );
  return result;
};

export const handleProductSupplyRange = async () => {

};

export const getGeo = async ({ businessId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getGeoUrl}`,
    {
      ...commonKeys,
      BusinessID: businessId
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return getGeoBff(result);
};

export const getAddress = async ({ idSelected, accountToken }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getAddressUrl}`,
    {
      ...commonKeys,
      IdSelected: idSelected,
      AccountToken: accountToken,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

export const handleAddress = async ({ }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleAddressUrl}`,
    {
      ...commonKeys,
      AccountToken,
      ProductID: null,
      IdSelected: null,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
      },
    }
  );
  return result;
};

