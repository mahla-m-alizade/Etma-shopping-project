export const getFiltersController = async (data) => {


    const filterData = data?.result?.map(
        ({
            ID,
            Title,
            SetDetail,
            SelectableValues,
            TypeInput,
            EffectiveInPrice
        }) => ({
            id: ID,
            title: Title || 'عنوان پیدا نشد',
            effectiveInPrice: EffectiveInPrice || false,
            selectableValues: JSON.parse(SelectableValues),
            items: JSON.parse(SetDetail)?.map(({ Name, ID }) => ({
                title: Name,
                id: ID
            })),
            typeInput: TypeInput || 'default'
        })
    );

    return filterData;
};