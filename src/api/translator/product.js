export const getProductsTranslator = ({ pageCount, isExist, pageIndex, businessId, selectedItems, search }) => ({
    pageSize: pageCount,
    existStatus: isExist,
    pageSelected: pageIndex,
    businessID: businessId,
    searchArray: selectedItems,
    param: search


});

export const deleteProductPricingTranslator = () => ({
    isDeleted: true
});