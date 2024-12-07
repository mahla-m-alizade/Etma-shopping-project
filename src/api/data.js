const AppToken = 'FC7501D5-23CC-4BC7-BB6B-93F3A00076D0';
const AccountToken = 'B81273F4-026B-4AEC-A876-BE8FB8013718';

export const getBusinessData = {
  AppToken,
  actcode: '1',
  UserID: 0,
  LnID: 1,
  BusinessID: null
};

export const getCategoriesData = {
  AppToken,
  actcode: '1',
  CategoryID: null,
  BusinessID: 1,
  UserID: 0,
  LnID: 1,
};

export const getGroupsData = {
  AppToken,
  actcode: 1,
  BusinessID: 1,
  UserID: 0,
  LnID: 1
};

export const getFiltersData = {
  AppToken,
  actcode: "1",
  CategoryID: 18,
  ProductID: null,
  UserID: 0,
  LnID: 1
};

export const getFilterData = {
  AppToken,
  AccountToken,
  UserID: 0,
  LnID: 1,
};

export const handleLoginData = {
  AppToken,
  UserID: 0,
  LnID: 1,
  TypeMessage: 1,
  DeviceType: 1,
};

export const handleFormData = {
  AppToken,
  AccountToken,
  LnID: 1,
  actcode: "1",
  FormData: null,
  BusinessID: 1,
};

export const getGeoData = {
  AppToken,
  BusinessID: 1,
  UserID: 0,
  LnID: 1
};

export const handleSendAndCheckMessage = {
  actcode: "3",
  Mobile: "09122592184",
  Message: "تست پیامک******",
  TypeMessage: 1,
  DeviceType: 1,
  IdSelected: 53,
  Param: 112812,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  UserID: 0,
  LnID: 1
}

export const getProductsData = {
  AppToken,
  actcode: '1',
  UserID: null,
  LnID: null,
};

export const getProductData = {
  LnID: 1,
  actcode: "1",
  BusinessID: 1,
  AppToken,
  UserID: 0
};

export const handleProductData = {
  AppToken,
  AccountToken,
  actcode: "1",
  LnID: 1,
};

export const getProductPricingData = {
  Actcode: '1',
  IsDeleted: 0,
  AppToken,
  AccountToken,
  LnID: 1,
};

export const handleProductPricingData = {
  AppToken,
  AccountToken,
  Actcode: "1",
  LnID: 1,
  FormData: null,
};

export const getProductSendingMethodData = {
  actcode: 1,
  Name: null,
  CountryID: null,
  ProvinceID: null,
  CityID: null,
  PlaceID: null,
  Address: null,
  AdditionalAddress: null,
  ZipCode: null,
  IsDeleted: null,
  IdSelected: null,
  AccountToken: null,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  LnID: 1
};

export const handleProductSendingMethodData = {
  actcode: 1,
  ProductId: null,
  SourceAddressID: null,
  SendingMethodID: null,
  PeriodSending: null,
  Cost: null,
  SupplyRangeID: null,
  IsDeleted: null,
  FormData: null,
  BusinessID: null,
  AccountToken: null,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  LnID: 1
};

export const getProductSupplyRangeData = {
  actcode: "1",
  Name: null,
  ProvinesArray: null,
  CityArray: null,
  PlaceArray: null,
  IsDeleted: null,
  IdSelected: null,
  AccountToken: null,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  LnID: 1
};

export const handleProductSupplyRangeData = {
  actcode: "1",
  IdSelected: null,
  AccountToken: null,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  LnID: 1
};

export const getAddressData = {
  actcode: 1,
  IdSelected: null,
  AccountToken: null,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  LnID: 1
};

export const handleAddressData = {
  actcode: "1",
  ProductID: null,
  IdSelected: null,
  AccountToken: null,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  LnID: 1
};
