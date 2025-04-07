export const getSupplyRangeController = (data) => {
    const cleanArrayName = (value) => {
        if (typeof value !== 'string' || !value.startsWith('[')) return value;
        return value
            .replace(/^\[|\]$/g, '')
            .replace(/"/g, '')
            .split(',')
            .join(', ');
    };

    const supplyRangeData = data?.map(
        ({
            ID,
            Datetime,
            Name,
            IsDeleted,
            CountryArray = [],
            CountryArrayName = '',
            ProvinceArray = [],
            ProvinceArrayName = '',
            CityArray = [],
            CityArrayName = '',
            PlaceArray = [],
            PlaceArrayName = ''
        }) => ({
            id: ID,
            dateTime: Datetime,
            title: Name,
            isDeleted: IsDeleted,
            countryArray: JSON.parse(CountryArray),
            countryArrayName: cleanArrayName(CountryArrayName),
            provinceArray: JSON.parse(ProvinceArray),
            provinceArrayName: cleanArrayName(ProvinceArrayName),
            cityArray: JSON.parse(CityArray),
            cityArrayName: cleanArrayName(CityArrayName),
            placeArray: JSON.parse(PlaceArray),
            placeArrayName: cleanArrayName(PlaceArrayName)
        })
    );

    return supplyRangeData;
};

export const handleSupplyRangeController = async (data) => {
    return data?.result[0];
};