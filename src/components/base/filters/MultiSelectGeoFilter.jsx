import { getGeo } from '@/api/apis';
import { useEffect, useState } from 'react';

const MultiSelectGeoFilter = ({
  label,
  cityIds,
  provincesIds,
  placeIds,
  handleCityIds,
  handleProvincesIds,
  handlePlaceIds,
  required,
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
  const [locationString, setLocationString] = useState(['', '', ''])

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

  const toggleItem = (handleFunction, list, id) => {
    if (list.includes(id)) {
      handleFunction(list.filter((item) => item !== id));
    } else {
      handleFunction([...list, id]);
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

    return searchItems.filter(({ name }) => {
      const lowerCaseItem = name?.toLowerCase();
      return lowerCaseItem?.startsWith(lowerCaseSearchValue);
    });
  };

  function isSubset(array1, array2) {
    const set2 = new Set(array2);
    return array1.some(element => set2.has(element));
  }

  function countCommonElements(array1, array2) {
    const commonElements = array2.filter(item => array1.includes(item));
    return commonElements.length; // Returns the count of common elements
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
          <span className="text-red-600">{required && '*'}</span>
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
              ({ name: provinceNameItem, id: provinceIdItem }) => (
                <li
                  key={provinceIdItem}
                  className="cursor-pointer mt-1 font-medium"
                >
                  <div className="flex items-center mb-4 gap-2">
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
                      {typeof provinceNameItem === 'string'
                        ? provinceNameItem
                        : 'Invalid name'}
                    </p>
                  </div>
                  {provincesId && provincesId === provinceIdItem && (
                    <ul className="mr-4">
                      <div className="flex items-center mb-4 gap-2">
                        <input
                          type="checkbox"
                          checked={
                            cities.length > 0 &&
                            cities.every((city) => cityIds.includes(city.id))
                          }
                          onChange={(e) => {
                            const { checked } = e.target;
                            const currentCityIds = cities.map(
                              (city) => city.id
                            );
                            handleCityIds(
                              checked
                                ? [...new Set([...cityIds, ...currentCityIds])]
                                : cityIds.filter(
                                  (id) => !currentCityIds.includes(id)
                                )
                            );
                            const commonCount = countCommonElements(idsExtractor(cities), cityIds)
                            if ((commonCount === 0 && e.target.checked === true) || (commonCount === 1 && e.target.checked === false)) {
                              toggleItem(
                                handleProvincesIds,
                                provincesIds,
                                provinceIdItem
                              );
                            }
                          }}
                          className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                        />
                        <p>
                          {typeof provinceNameItem === 'string'
                            ? `انتخاب کل استان`
                            : 'Invalid name'}
                        </p>
                      </div>
                      {fuzzySearch(
                        cities,
                        search,
                        !!provincesId && !cityId && !placeId
                      )?.map(({ name: cityNameItem, id: cityIdItem }) => (
                        <li
                          className="mt-1"
                          key={`${provinceIdItem}${cityIdItem}`}
                        >
                          <div className="flex items-center mb-4 gap-2">
                            <input
                              type="checkbox"
                              checked={cityIds.includes(cityIdItem)}
                              value={cityIdItem}
                              onChange={(e) => {
                                toggleItem(handleCityIds, cityIds, +e.target.value);
                                setPlaceId(null);
                                setSearch('');
                                const commonCount = countCommonElements(idsExtractor(cities), placeIds)
                                if ((commonCount === 0 && e.target.checked === true) || (commonCount === 1 && e.target.checked === false)) {
                                  toggleItem(
                                    handleProvincesIds,
                                    provincesIds,
                                    provinceIdItem
                                  );
                                }
                              }}
                              className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                            />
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
                              {typeof cityNameItem === 'string'
                                ? cityNameItem
                                : 'Invalid name'}
                            </p>
                          </div>
                          {places.length > 0 && cityId && cityId === cityIdItem && (
                            <ul className="mr-4">
                              <div className="flex items-center mb-4 gap-2">
                                <input
                                  type="checkbox"
                                  checked={
                                    cities.length > 0 &&
                                    cities.every((city) => cityIds.includes(city.id))
                                  }
                                  onChange={(e) => {
                                    const { checked } = e.target;
                                    const currentCityIds = cities.map(
                                      (city) => city.id
                                    );
                                    handleCityIds(
                                      checked
                                        ? [...new Set([...cityIds, ...currentCityIds])]
                                        : cityIds.filter(
                                          (id) => !currentCityIds.includes(id)
                                        )
                                    );
                                    const commonCount = countCommonElements(idsExtractor(places), placeIds)
                                    if ((commonCount === 0 && e.target.checked === true) || (commonCount === 1 && e.target.checked === false)) {
                                      toggleItem(
                                        handleProvincesIds,
                                        provincesIds,
                                        provinceIdItem
                                      );
                                      toggleItem(handleCityIds, cityIds, +e.target.value);
                                    }
                                  }}
                                  className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                                />
                                <p>
                                  {typeof provinceNameItem === 'string'
                                    ? `انتخاب کل شهر`
                                    : 'Invalid name'}
                                </p>
                              </div>
                              {fuzzySearch(
                                places,
                                search,
                                provincesId && cityIds && !placeId
                              )?.map(
                                ({ name: placeNameItem, id: placeIdItem }) => (
                                  <li
                                    className="mt-1"
                                    key={`${provinceIdItem}${cityIdItem}${placeIdItem}`}
                                  >
                                    <div className="flex items-center mb-4 gap-2">
                                      <input
                                        type="checkbox"
                                        checked={placeIds.includes(placeIdItem)}
                                        onChange={(e) => {
                                          toggleItem(
                                            handlePlaceIds,
                                            placeIds,
                                            placeIdItem
                                          )
                                          const commonCount = countCommonElements(idsExtractor(places), placeIds)
                                          if ((commonCount === 0 && e.target.checked === true) || (commonCount === 1 && e.target.checked === false)) {
                                            toggleItem(
                                              handleProvincesIds,
                                              provincesIds,
                                              provinceIdItem
                                            );
                                            toggleItem(handleCityIds, cityIds, cityIdItem);
                                          }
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
                                        {typeof placeNameItem === 'string'
                                          ? placeNameItem
                                          : 'Invalid name'}
                                      </p>
                                    </div>
                                  </li>
                                )
                              )}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MultiSelectGeoFilter;
