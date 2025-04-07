export const getAddressController = async (data) => {
    return data?.map(
        ({
            ID,
            Datetime,
            AccountToken,
            Name,
            CountryID,
            CountryName,
            ProvinceID,
            ProvinceName,
            CityID,
            CityName,
            PlaceID,
            PlaceName,
            Address,
            AdditionalAddress,
            ZipCode,
            IsDeleted
        }) => {
            return {
                id: ID,
                dateTime: Datetime,
                title: Name,
                countryId: CountryID,
                countryName: CountryName,
                provinceId: ProvinceID,
                provinceName: ProvinceName,
                cityId: CityID,
                cityName: CityName,
                placeId: PlaceID,
                placeName: PlaceName,
                address: Address,
                additionalAddress: AdditionalAddress,
                zipCode: ZipCode,
                isDeleted: IsDeleted
            };
        }
    );
};

export const handleAddressController = async (data) => {
    return data?.result[0];
};


export const getGeoController = async (data) => {
    return data?.map(
        ({ ID, Datetime, IsDeleted, CountryID, Name, Tel_prefix }) => {
            return {
                id: ID,
                name: Name
            };
        }
    );
};