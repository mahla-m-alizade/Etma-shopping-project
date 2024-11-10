export const getBusinessData = {
  AppToken: 'FC7501D5-23CC-4BC7-BB6B-93F3A00076D0',
  actcode: '1',
  UserID: 0,
  LnID: 1,
  BusinessID: null
};

export const getCategoriesData = {
  AppToken: 'FC7501D5-23CC-4BC7-BB6B-93F3A00076D0',
  actcode: '1',
  CategoryID: null,
  BusinessID: 1,
  UserID: 0,
  LnID: 1,
};

export const getProductsData = {
  AppToken: 'FC7501D5-23CC-4BC7-BB6B-93F3A00076D0',
  actcode: '1',
  UserID: null,
  LnID: null,
};

export const getProductData = {
  LnID: 1,
  actcode: "1",
  BusinessID: 1,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  UserID: 0
};

export const getFiltersData = {
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  actcode: "1",
  CategoryID: 18,
  ProductID: null,
  UserID: 0,
  LnID: 1
};

export const getGeoData = {
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  BusinessID: 1,
  UserID: 0,
  LnID: 1
};

export const getGroupsData = {
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  actcode: 1,
  BusinessID: 1,
  UserID: 0,
  LnID: 1
};

export const getProductParameterData = {
  actcode: 1,
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  AccountToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  UserID: 0,
  LnID: 1
};

export const getProductPricingData = {
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  actcode: 1,
  BusinessID: 1,
  UserID: 0,
  LnID: 1
};

/*************************************************************.POST.*********************************************************************/

export const handleLoginData = {
  AppToken: "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
  UserID: 0,
  LnID: 1,
  TypeMessage: 1,
  DeviceType: 1,
};

export const handleInsertEditProductData = {
  Actcode: 1,
  MainPhotoLink: "https://static.etma.ir/UserFiles/etmashop/Images/Product/202404200905302942.png?w=632&h=632",
  AppToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  AccountToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  LnID: 1,
};

export const handleInsertEditFormData = {
  actcode: 1,
  FormType: 2,
  BusinessID: 1,
  RelationID: null,
  FormDetailID: null,
  SelectedValues: null,
  FormData: null,
  AppToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  AccountToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  LnID: 1
};

export const handleDeliveringData = {
  actcode: 1,
  FormType: 1,
  BusinessID: 1,
  RelationID: null,
  FormDetailID: null,
  SelectedValues: null,
  FormData: null,
  AppToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  AccountToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  LnID: 1
};

export const handleInsertEditProductPricingData = {
  AppToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  AccountToken: "BCDF8644-6970-47A8-AA59-B7083EFAF2F5",
  Actcode: "1",
  IsDeleted: 0,
  LnID: 1,
};