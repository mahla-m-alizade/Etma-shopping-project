import { getGeo } from '@/api/endpoint';
import useFetchOnce from '@/hooks/useFetch';
import { useEffect, useState } from 'react';

const GeoFilter = ({ mainTitle = 'مرتب بر اساس', multiSelect = true }) => {
  const [isOpen, setOpen] = useState(false);
  const [searchType, setSearchType] = useState(1);
  const [search, setSearch] = useState('');
  const [cities, setCities] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [provincesIds, setProvincesIds] = useState([]);
  const [cityIds, setCityIds] = useState([]);
  const [districtIds, setDistrictIds] = useState([]);
  const [provincesId, setProvincesId] = useState('');
  const [cityId, setCityId] = useState('');
  const { data: provinces } = useFetchOnce(getGeo, {
    actCode: '2',
    IdSelected: null
  });

  useEffect(() => {
    if (provincesId) {
      const fetchCities = async () => {
        const citiesData = await getGeo({ actCode: '3', IdSelected: provincesId });
        setCities(citiesData || []); // Ensure citiesData is an array or empty
      };
      fetchCities();
    } else {
      setCities([]);
    }
  }, [provincesId]);

  useEffect(() => {
    if (cityId) {
      const fetchDistricts = async () => {
        const districtsData = await getGeo({ actCode: '4', IdSelected: cityId });
        setDistricts(districtsData || []); // Ensure districtsData is an array or empty
      };
      fetchDistricts();
    } else {
      setDistricts([]);
    }
  }, [cityId]);

  const toggleItem = (setState, list, id) => {
    setState((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const fuzzySearch = (searchItems = [], searchValue = '') => {
    const lowerCaseSearchValue = searchValue.toLowerCase();
    const exactMatch = searchItems.find(({ name }) =>
      name?.toLowerCase() === lowerCaseSearchValue
    );

    if (exactMatch) {
      return [exactMatch];
    }

    return searchItems.filter(({ name }) => {
      const lowerCaseItem = name?.toLowerCase();
      return (
        lowerCaseItem?.includes(lowerCaseSearchValue) ||
        lowerCaseItem?.startsWith(lowerCaseSearchValue) ||
        lowerCaseItem?.endsWith(lowerCaseSearchValue) ||
        fuzzyMatch(lowerCaseItem, lowerCaseSearchValue)
      );
    });
  };

  const fuzzyMatch = (str1 = '', str2 = '') => {
    const str1Array = str1.split('');
    const str2Array = str2.split('');
    let matchCount = 0;
    let consecutiveMatchCount = 0;

    str1Array.forEach((char, i) => {
      if (str2Array.includes(char)) {
        matchCount++;
        if (i > 0 && str2Array.includes(str1Array[i - 1])) {
          consecutiveMatchCount++;
        }
      }
    });

    return (
      matchCount / str2Array.length > 0.5 &&
      consecutiveMatchCount / str2Array.length > 0.3
    );
  };

  return (
    <div className="pt-2 p-2 rounded-md border border-gray-300">
      <div className='flex flex-row w-full rounded-md border-gray-300 border-2'>
        <div className="w-3/12">
          <select id="states" className="bg-gray-50 text-gray-900 text-xs w-full py-3 pr-7 border-none" onChange={(e) => setSearchType(Number(e.target.value))} dir='rtl'>
            <option value="2">استان</option>
            <option value="3">شهر</option>
            <option value="4">محله</option>
          </select>
        </div>
        <div className="w-10/12 border-r-2 border-gray-200">
          <input
            type="text"
            className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 border-none"
            placeholder={`جستجو`}
            onChange={(e) => {
              setSearch(e.target.value)
              setProvincesId('')
              setCityId('')
            }}
            value={search}
          />
        </div>
      </div>
      <div
        className={`space-y-1 mt-2 h-48 ${provinces?.length > 3 && 'overflow-y-scroll'
          }`}
      >
        <ul className="list-none text-gray-800 text-sm">
          {fuzzySearch(provinces, search).map(({ name, id }) => (
            <li
              key={id}
              className="cursor-pointer mt-1 font-medium"
            >
              <div className="flex items-center mb-4 gap-2">
                <input
                  id="default-checkbox"
                  type="checkbox"
                  checked={provincesIds.includes(id)}
                  onChange={() => toggleItem(setProvincesIds, provincesIds, id)}
                  className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                />
                <p onClick={() => setProvincesId((prev) => (prev === id ? '' : id))}>{typeof name === 'string' ? name : 'Invalid name'}</p>
              </div>
              {provincesId && (
                <ul className="mr-4">
                  {cities.map(({ name, id }) => (
                    <li className="mt-1" key={id}>
                      <div className="flex items-center mb-4 gap-2">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          checked={cityIds.includes(id)}
                          onChange={() => toggleItem(setCityIds, cityIds, id)}
                          className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                        />
                        <p onClick={() => setCityId((prev) => (prev === id ? '' : id))}>{typeof name === 'string' ? name : 'Invalid name'}</p>
                      </div>
                      {cityId && (
                        <ul className="mr-4">
                          {districts.map(({ name, id }) => (
                            <li className="mt-1" key={id}>
                              <div className="flex items-center mb-4 gap-2">
                                <input
                                  id="default-checkbox"
                                  type="checkbox"
                                  checked={districtIds.includes(id)}
                                  onChange={() => toggleItem(setDistrictIds, districtIds, id)}
                                  className="w-4 h-4 bg-gray-100 border-gray-300 rounded"
                                />
                                <p>{typeof name === 'string' ? name : 'Invalid name'}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default GeoFilter;
