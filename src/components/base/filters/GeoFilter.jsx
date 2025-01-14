import { getGeo } from '@/api/apis';
import { useEffect, useState } from 'react';

const GeoFilter = ({
  label,
  required,
  error,
  mainTitle = 'مرتب بر اساس',
  multiSelect = false
}) => {
  const [searchPlaceHolder, setSearchPlaceHolder] = useState('');
  const [search, setSearch] = useState('');
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [places, setPlaces] = useState([]);
  const [provincesIds, setProvincesIds] = useState([]);
  const [cityIds, setCityIds] = useState([]);
  const [placeIds, setPlaceIds] = useState([]);
  const [provincesId, setProvincesId] = useState(null);
  const [cityId, setCityId] = useState(null);
  const [placeId, setPlaceId] = useState(null);

  useEffect(() => {
    const fetchCities = async () => {
      const citiesData = await getGeo({
        actCode: '2',
        parentId: null,
        IdSelected: search && provincesId ? provincesId : null
      });
      setProvinces(citiesData || []);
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

  const toggleItem = (setState, list, id) => {
    setState((prev) => {
      if (multiSelect) {
        if (prev.includes(id)) {
          return prev.filter((item) => item !== id);
        } else {
          return [...prev, id];
        }
      } else {
        return prev.includes(id) ? [] : [id];
      }
    });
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

  return (
    <div className="text-right">
      <div className="flex flex-row justify-between mb-2">
        <label
          htmlFor="business"
          className="text-sm font-semibold text-gray-900 flex flex-row gap-1"
        >
          <span>{label}</span>
          <span className="text-primary">{required && '*'}</span>
        </label>
        <p className="text-primary text-xs">{error}</p>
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
                    <input
                      type="checkbox"
                      checked={
                        multiSelect
                          ? provincesIds.includes(provinceIdItem)
                          : provincesId === provinceIdItem
                      }
                      onChange={() => {
                        setCityId(null);
                        setPlaceId(null);
                        setSearch('');
                        multiSelect
                          ? toggleItem(
                              setProvincesIds,
                              provincesIds,
                              provinceIdItem
                            )
                          : setProvincesId((prev) =>
                              prev === provinceIdItem ? '' : provinceIdItem
                            );
                      }}
                      className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                    />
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
                              checked={
                                multiSelect
                                  ? cityIds.includes(cityIdItem)
                                  : cityId === cityIdItem
                              }
                              onChange={(e) => {
                                setPlaceId(null);
                                setSearch('');
                                multiSelect
                                  ? toggleItem(setCityIds, cityIds, cityIdItem)
                                  : setCityId((prev) =>
                                      prev === cityIdItem ? '' : cityIdItem
                                    );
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
                          {cityId && cityId === cityIdItem && (
                            <ul className="mr-4">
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
                                        checked={
                                          multiSelect
                                            ? placeIds.includes(placeIdItem)
                                            : placeId === placeIdItem
                                        }
                                        onChange={() =>
                                          multiSelect
                                            ? toggleItem(
                                                setPlaceIds,
                                                placeIds,
                                                placeIdItem
                                              )
                                            : setPlaceId((prev) =>
                                                prev === placeIdItem
                                                  ? ''
                                                  : placeIdItem
                                              )
                                        }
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

export default GeoFilter;
