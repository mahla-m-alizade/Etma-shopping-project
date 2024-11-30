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

export const getFiltersData = {
  AppToken,
  actcode: "1",
  CategoryID: 18,
  ProductID: null,
  UserID: 0,
  LnID: 1
};

export const getGeoData = {
  AppToken,
  BusinessID: 1,
  UserID: 0,
  LnID: 1
};

export const getGroupsData = {
  AppToken,
  actcode: 1,
  BusinessID: 1,
  UserID: 0,
  LnID: 1
};

export const getProductParameterData = {
  actcode: 1,
  AppToken,
  AccountToken,
  UserID: 0,
  LnID: 1,
  categoryID: 18
};

export const getProductPricingData = {
  Actcode: '1',
  IsDeleted: 0,
  AppToken,
  AccountToken,
  LnID: 1,
};

/*************************************************************.POST.*********************************************************************/

export const handleLoginData = {
  AppToken,
  UserID: 0,
  LnID: 1,
  TypeMessage: 1,
  DeviceType: 1,
};

export const handleInsertEditProductData = {
  AppToken,
  AccountToken,
  actcode: "1",
  LnID: 1,
};

export const handleInsertEditFormData = {
  AppToken,
  AccountToken,
  LnID: 1,
  actcode: "1",
  FormData: null,
  BusinessID: 1,
};

export const handleDeliveringData = {
  actcode: 1,
  FormType: 1,
  BusinessID: 1,
  RelationID: null,
  FormDetailID: null,
  SelectedValues: null,
  FormData: null,
  AppToken,
  AccountToken,
  LnID: 1
};

export const handleInsertEditProductPricingData = {
  AppToken,
  AccountToken,
  Actcode: "1",
  IsDeleted: 0,
  LnID: 1,
  FormData: null,
};