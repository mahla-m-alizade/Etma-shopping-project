export const handleFormTranslator = ({ productId, id, value }) => ({
    formType: 2,
    relationID: productId,
    formDetailID: id,
    selectedValues: value + '',
    formData: null
}); 