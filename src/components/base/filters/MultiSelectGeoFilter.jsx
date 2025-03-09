import { getGeo } from '@/api/apis';
import { useEffect, useState } from 'react';
import { TiMinus, TiPlus } from 'react-icons/ti';

const MultiSelectGeoFilter = ({
  label = '',
  cityIds = [],
  provincesIds = [],
  placeIds = [],
  handleCityIds = () => {},
  handleProvincesIds = () => {},
  handlePlaceIds = () => {},
  required = false,
  error,
  mainTitle = 'مرتب بر اساس'
}) => {
  const [searchPlaceHolder, setSearchPlaceHolder] = useState('');
  const [search, setSearch] = useState('');
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [places, setPlaces] = useState([]);
  const [cityId, setCityId] = useState(null);
  const [provincesId, setProvincesId] = useState(null);
  const [placeId, setPlaceId] = useState(null);

  console.log({ cityIds, provincesIds, placeIds });

  useEffect(() => {
    const fetchCities = async () => {
      const provincesData = await getGeo({
        actCode: '2',
        parentId: null,
        IdSelected: search && provincesId ? provincesId : null
      });
      setProvinces(provincesData || []);
    };
    fetchCities();
  }, [provincesId, search]);

  useEffect(() => {
    if (provincesId) {
      const fetchCities = async () => {
        const citiesData = await getGeo({
          actCode: '3',
          parentId: provincesId,
          IdSelected: search && cityId ? cityId : null
        });
        setCities(citiesData || []);
      };
      fetchCities();
    } else {
      setCities([]);
    }
  }, [provincesId, search]);

  useEffect(() => {
    if (cityId) {
      const fetchDistricts = async () => {
        const placesData = await getGeo({
          actCode: '4',
          parentId: cityId,
          IdSelected: search && placeId ? placeId : null
        });
        setPlaces(placesData || []);
      };
      fetchDistricts();
    } else {
      setPlaces([]);
    }
  }, [cityId, search]);

  const toggleItem = (handleFunction, list, id, checked) => {
    if (checked) {
      handleFunction([...new Set([...list, id])]);
    } else {
      handleFunction([...new Set(list?.filter((item) => item !== id))]);
    }
  };

  const fuzzySearch = (searchItems = [], searchValue = '', enabled, id) => {
    if (!enabled) return searchItems;
    const lowerCaseSearchValue = searchValue.toLowerCase();
    const exactMatch = searchItems.find(
      ({ name }) => name?.toLowerCase() === lowerCaseSearchValue
    );

    if (exactMatch) {
      return [exactMatch];
    }

    return searchItems?.filter(({ name }) => {
      const lowerCaseItem = name?.toLowerCase();
      return lowerCaseItem?.startsWith(lowerCaseSearchValue);
    });
  };

  function isSubset(array1, array2) {
    const set2 = new Set(array2);
    return array1.some((element) => set2.has(element));
  }

  function countCommonElements(array1, array2) {
    const commonElements = array2?.filter((item) => array1?.includes(item));
    return commonElements.length;
  }

  function idsExtractor(array) {
    const arrayIds = array?.map(({ id }) => id);
    return arrayIds;
  }

  return (
    <div className="text-right">
      <div className="flex flex-row justify-between mb-2">
        <label
          htmlFor="business"
          className="text-sm font-semibold text-gray-900 flex flex-row gap-1"
        >
          <span>{label}</span>
          {required && <span className="text-red-500 text-xs">*</span>}
        </label>
        <p className="text-red= text-xs">{error}</p>
      </div>
      <div className="pt-2 p-2 rounded-md border border-gray-300">
        <div className="flex flex-row w-full rounded-md border-gray-300 border-2">
          <input
            type="text"
            className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 border-none"
            placeholder={`جستجو در ${searchPlaceHolder || 'نام استان'}`}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            value={search}
          />
        </div>
        <div className="space-y-1 mt-2 h-48 overflow-y-scroll">
          <ul className="list-none text-gray-800 text-sm">
            {fuzzySearch(provinces, search, !provincesId)?.map(
              ({ name: provinceNameItem, id: provinceIdItem }) => {
                const allProvincesSelected =
                  cityIds.length > 0 &&
                  cities.every((city) => cityIds?.includes(city.id));
                return (
                  <li
                    key={provinceIdItem}
                    className="cursor-pointer mt-1 font-medium"
                  >
                    <div className="flex items-center mb-4 gap-2">
                      <div>
                        {provincesId && provinceIdItem === provincesId ? (
                          <TiMinus />
                        ) : (
                          <TiPlus />
                        )}
                      </div>
                      <p
                        onClick={() => {
                          setSearchPlaceHolder(
                            provincesId ? '' : `استان ${provinceNameItem}`
                          );
                          setProvincesId((prev) =>
                            prev === provinceIdItem ? '' : provinceIdItem
                          );
                        }}
                      >
                        {provinceNameItem}
                      </p>
                    </div>
                    {provincesId && provincesId === provinceIdItem && (
                      <ul className="mr-4">
                        <div className="flex items-center mb-4 gap-2">
                          <input
                            type="checkbox"
                            checked={allProvincesSelected}
                            onChange={(e) => {
                              const { checked } = e.target;
                              const currentCityIds = cities?.map(
                                (city) => city.id
                              );
                              handleCityIds(
                                checked
                                  ? [
                                      ...new Set([
                                        ...cityIds,
                                        ...currentCityIds
                                      ])
                                    ]
                                  : cityIds?.filter(
                                      (id) => !currentCityIds?.includes(id)
                                    )
                              );
                              toggleItem(
                                handleProvincesIds,
                                provincesIds,
                                provinceIdItem,
                                checked
                              );
                            }}
                            className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                          />
                          <p>{`انتخاب کل ${provinceNameItem}`}</p>
                        </div>
                        {!allProvincesSelected &&
                          fuzzySearch(
                            cities,
                            search,
                            !!provincesId && !cityId && !placeId
                          )?.map(({ name: cityNameItem, id: cityIdItem }) => {
                            const allCitiesSelected =
                              (placeIds?.includes(0) &&
                                cityIds?.includes(cityIdItem)) ||
                              (placeIds.length > 0 &&
                                places.every((place) =>
                                  placeIds?.includes(place.id)
                                ));
                            return (
                              <li
                                className="mt-1"
                                key={`${provinceIdItem}${cityIdItem}`}
                              >
                                <div className="flex items-center mb-4 gap-2">
                                  <div>
                                    {cityId && cityIdItem === cityId ? (
                                      <TiMinus />
                                    ) : (
                                      <TiPlus />
                                    )}
                                  </div>
                                  <p
                                    onClick={() => {
                                      setSearchPlaceHolder(
                                        cityId ? '' : `شهر ${cityNameItem}`
                                      );
                                      setCityId((prev) =>
                                        prev === cityIdItem ? '' : cityIdItem
                                      );
                                    }}
                                  >
                                    {cityNameItem}
                                  </p>
                                </div>
                                {cityId && cityId === cityIdItem && (
                                  <ul className="mr-4">
                                    <div className="flex items-center mb-4 gap-2">
                                      <input
                                        type="checkbox"
                                        checked={allCitiesSelected}
                                        onChange={(e) => {
                                          const { checked } = e.target;
                                          const currentPlacesIds = places?.map(
                                            (place) => place.id
                                          );
                                          const finalIds = checked
                                            ? [
                                                ...new Set([
                                                  ...placeIds,
                                                  ...currentPlacesIds
                                                ])
                                              ]
                                            : placeIds?.filter(
                                                (id) =>
                                                  !currentPlacesIds?.includes(
                                                    id
                                                  )
                                              );
                                          handlePlaceIds(finalIds);
                                          toggleItem(
                                            handleProvincesIds,
                                            provincesIds,
                                            provinceIdItem,
                                            checked
                                          );
                                          toggleItem(
                                            handleCityIds,
                                            cityIds,
                                            cityIdItem,
                                            checked
                                          );
                                        }}
                                        className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                                      />
                                      <p>{`انتخاب کل ${cityNameItem}`}</p>
                                    </div>
                                    {!allCitiesSelected &&
                                      fuzzySearch(
                                        places,
                                        search,
                                        provincesId && cityIds && !placeId
                                      )?.map(
                                        ({
                                          name: placeNameItem,
                                          id: placeIdItem
                                        }) => (
                                          <li
                                            className="mt-1"
                                            key={`${provinceIdItem}${cityIdItem}${placeIdItem}`}
                                          >
                                            <div className="flex items-center mb-4 gap-2">
                                              <input
                                                type="checkbox"
                                                checked={placeIds?.includes(
                                                  placeIdItem
                                                )}
                                                onChange={(e) => {
                                                  const { checked } = e.target;
                                                  const commonCount =
                                                    countCommonElements(
                                                      idsExtractor(places),
                                                      placeIds
                                                    );
                                                  toggleItem(
                                                    handleProvincesIds,
                                                    provincesIds,
                                                    provinceIdItem,
                                                    commonCount > 1 || checked
                                                  );
                                                  toggleItem(
                                                    handleCityIds,
                                                    cityIds,
                                                    cityIdItem,
                                                    commonCount > 1 || checked
                                                  );
                                                  toggleItem(
                                                    handlePlaceIds,
                                                    placeIds,
                                                    placeIdItem,
                                                    checked
                                                  );
                                                }}
                                                className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                                              />
                                              <p
                                                onClick={() =>
                                                  setPlaceId((prev) =>
                                                    prev === placeIdItem
                                                      ? ''
                                                      : placeIdItem
                                                  )
                                                }
                                              >
                                                {placeNameItem}
                                              </p>
                                            </div>
                                          </li>
                                        )
                                      )}
                                  </ul>
                                )}
                              </li>
                            );
                          })}
                      </ul>
                    )}
                  </li>
                );
              }
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MultiSelectGeoFilter;
