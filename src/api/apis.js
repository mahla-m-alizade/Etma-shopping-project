import {
  getAddressBff,
  getBusinessBff,
  getCategoriesBff,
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
  handleFormBff,
  handleProductBff,
  handleProductPricingBff,
  handleProductSendingMethodBff
} from './bff';
import { post } from './fetch';
import {
  getAddressUrl,
  getBusinessUrl,
  getCategoriesUrl,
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
  handleFormUrl,
  handlePricingUrl,
  handleProductSendingMethodUrl,
  handleProductUrl,
  handleSendMessageUrl,
  handleSupplyRangeUrl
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

export const getCategories = async ({ businessId, categoryId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getCategoriesUrl}`,
    {
      ...commonKeys,
      BusinessID: businessId,
      CategoryID: categoryId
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

export const handleForm = async ({ businessId, productId, formData, id, value, typeInput }) => {
  // when what to send whole data use formData 
  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleFormUrl}`,
    {
      ...commonKeys,
      formType: typeInput,
      businessId,
      relationID: productId,
      formDetailID: id,
      selectedValues: [+value],
      FormData: null
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  return handleFormBff(result);
};


//mona changes ============================================================================


// export const sendMessage = async ({ PhoneNumber }) => {
//   const result = await post(
//     `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
//     {
//       ...commonKeys,
//       AccountToken: null,
//       actcode: 1,
//       Mobile: PhoneNumber,
//       Message: message,
//       TypeMessage: 1,
//       DeviceType: 1,
//       IdSelected: null,
//       Param: null,
//       UserID: null,
//       LnID: 1
//     },
//     {
//       Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
//     }
//   );
//   console.log('apis- sendMessage - result =>', result);

//   return handleProductSendingMethodBff(result);
// };

// export const getCode = async ({ PhoneNumber }) => {
//   const result = await post(
//     `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
//     {
//       ...commonKeys,
//       AccountToken: null,
//       actcode: 2,
//       Mobile: PhoneNumber,
//       Message: 'تست پیامک******',
//       TypeMessage: 1,
//       DeviceType: 1,
//       IdSelected: null,
//       Param: null,
//       UserID: null,
//       LnID: 1
//     },
//     {
//       Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
//     }

//   );
//   console.log('apis- getcode - result =>', result);


//   return handleProductSendingMethodBff(result);
// };

// export const getToken = async ({ PhoneNumber, id, code }) => {
//   const result = await post(
//     `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
//     {
//       ...commonKeys,
//       AccountToken: null,
//       actcode: 3,
//       Mobile: PhoneNumber,
//       Message: 'تست پیامک******',
//       TypeMessage: 1,
//       DeviceType: 1,
//       IdSelected: id,
//       Param: code,
//       UserID: 0,
//       LnID: 1
//     },
//     {
//       Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
//     }
//   );

//   return getTokenBff(result);
// };

//============================================================================================


export const sendMessage = async ({ PhoneNumber }) => {

  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
    {
      // ...commonKeys,
      AccountToken: null,
      actcode: 1,
      Mobile: PhoneNumber,
      Message: Msg || "پیام تستی پیش‌فرض",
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
    Message: 'تست پیامک******',
    TypeMessage: 1,
    DeviceType: 1,
    IdSelected: null,
    Param: null,
    UserID: 0,
  }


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
  console.log('📌 PhoneNumber in getToken:', PhoneNumber);
  console.log('📌 id in getToken:', id);
  console.log('📌 otp in getToken:', otp);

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
    UserID: 0,
    // LnID: 1
  };

  console.log("📌 Request body sent to API:", requestBody);

  const result = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
    requestBody,
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );

  console.log("📌 Response from getToken API:", result);

  return getTokenBff(result);
};



// export const getToken = async ({ PhoneNumber, id, code }) => {
//   console.log('apis- PhoneNumber in getToken - result =>', PhoneNumber);

//   const result = await post(
//     `${process.env.NEXT_PUBLIC_API_URL}${handleSendMessageUrl}`,
//     {
//       // ...commonKeys,
//       AccountToken: null,
//       actcode: 3,
//       Mobile: PhoneNumber,
//       Message: 'تست پیامک******',
//       TypeMessage: 1,
//       DeviceType: 1,
//       IdSelected: id,
//       Param: code,
//       UserID: 0,
//       LnID: 1
//     },
//     {
//       Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
//     }
//   );

//   return getTokenBff(result);
// };

//======================================================================================================================================================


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
      ExistStatus: +isExist,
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
      BusinessID: businessId,
      ProductId: productId
    },
    { Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}` }
  );

  return getProductBff(result);
};

export const handleProduct = async ({ businessId, categoryId, productType, productName, productMemo, mainPhotoLink, idSelected }) => {
  /*
  just to last step could be Edit
      //   {
      //     "status": "DONE",
      //     "result": [
      //         {
      //             "Status": 1,
      //             "Meesage": null,
      //             "ProductID": 505
      //         }
      //     ]
      // }
      //   {
      //     "status": "FAILED",
      //     "error": {
      //         "code": "SERVICE_CALL_ERROR",
      //         "message": "خطای پردازش سرور : Cannot insert the value NULL into column 'Name', table 'SalesManagement.dbo.Tbl4_Product';"
      //     }
      // }
  */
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
      idSelected
    },
    {
      Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
    }
  );
  return handleProductBff(result);
};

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

export const deleteProductPricing = async ({
  id
}) => {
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

export const getSendingMethod = async ({
  id, productId
}) => {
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

export const getProductSendingMethod = async ({
  id,
  productId
}) => {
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
  return result;
};

export const deleteProductSendingMethod = async ({
  id
}) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${handleProductSendingMethodUrl}`,
    {
      ...commonKeys,
      actId: 10,
      IdSelected: id
    },
    {
      headers: {
        Authorization: `${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`
      }
    }
  );
  return result;
};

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
}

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

export const deleteSupplyRange = async ({
  id
}) => {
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

export const getGeo = async ({ actCode, IdSelected, businessId, parentId }) => {
  const { result } = await post(
    `${process.env.NEXT_PUBLIC_API_URL}${getGeoUrl}`,
    {
      ...commonKeys,
      businessId,
      actCode,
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
  return result;
};
