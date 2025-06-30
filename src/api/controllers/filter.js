export const getFiltersController = async (data) => {
    // Handle cases where data or data.result might be undefined/null
    if (!data?.result || !Array.isArray(data.result)) {
        return [];
    }

    const filterData = data.result.map(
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
            selectableValues: JSON.parse(SelectableValues || '[]'),
            items: JSON.parse(SetDetail || '[]')?.map(({ Name, ID }) => ({
                title: Name,
                id: ID
            })) || [],
            typeInput: TypeInput || 'default'
        })
    );

    return filterData || [];
};