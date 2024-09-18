import { getGeo } from '@/api/endpoint';
import { useEffect, useState } from 'react';

const GeoFilter = ({ mainTitle, items, selectedItems, handleSelectedId }) => {
  debugger;
  const [isOpen, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [cities, setCities] = useState();
  const [provinces, setProvinces] = useState([]);
  const [clickedId, setClickedId] = useState();

  useEffect(() => {
    (async () => {
      const provincesData = await getGeo({
        actcode: '2',
        IdSelected: null
      });
      console.log(provincesData);
      setProvinces(provincesData);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const citiesData = await getGeo({
        actcode: '3',
        IdSelected: 1
      });
      setCities(citiesData);
    })();
  }, []);
  useEffect(() => {
    setClickedId();
  }, [search]);

  function fuzzySearch(items, searchValue) {
    const lowerCaseSearchValue = searchValue.toLowerCase();
    const exactMatch = items.find((item) => {
      const lowerCaseItem = item.name.toLowerCase();
      return lowerCaseItem === lowerCaseSearchValue;
    });

    if (exactMatch) {
      return [exactMatch];
    } else {
      return items.filter((item) => {
        const lowerCaseItem = item.name.toLowerCase();
        return (
          lowerCaseItem.includes(lowerCaseSearchValue) ||
          lowerCaseItem.startsWith(lowerCaseSearchValue) ||
          lowerCaseItem.endsWith(lowerCaseSearchValue) ||
          fuzzyMatch(lowerCaseItem, lowerCaseSearchValue)
        );
      });
    }
  }

  function fuzzyMatch(str1, str2) {
    const str1Array = str1.split('');
    const str2Array = str2.split('');
    let matchCount = 0;
    let consecutiveMatchCount = 0;
    for (let i = 0; i < str1Array.length; i++) {
      for (let j = 0; j < str2Array.length; j++) {
        if (str1Array[i] === str2Array[j]) {
          matchCount++;
          if (i > 0 && j > 0 && str1Array[i - 1] === str2Array[j - 1]) {
            consecutiveMatchCount++;
          }
          break;
        }
      }
    }
    return (
      matchCount / str2Array.length > 0.5 &&
      consecutiveMatchCount / str2Array.length > 0.3
    );
  }

  return (
    <div className={`border-t border-gray-200 ${isOpen && 'pb-4'}`}>
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white pt-3 text-gray-700"
          aria-controls="filter-section-mobile-0"
          aria-expanded="false"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="text-sm font-extrabold">{mainTitle}</span>
          <span className="flex items-center">
            {!isOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </span>
        </button>
      </h3>
      {isOpen && (
        <div className="pt-2" id="filter-section-mobile-0">
          <div>
            <input
              type="text"
              id="first_name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm block w-full p-2.5"
              placeholder={`جستجو بر اساس  نام استان`}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div
            className={`space-y-1 mt-2 h-48 ${
              provinces?.length > 3 && 'overflow-y-scroll'
            }`}
          >
            <ul className="list-none text-gray-800 text-sm">
              {fuzzySearch(provinces, search).map(({ name, id }: any) => {
                return (
                  <li
                    onClick={() =>
                      setClickedId((prev) => (prev === id ? '' : id))
                    }
                    className="cursor-pointer mt-1 font-medium"
                  >
                    {name}
                    {clickedId === id && (
                      <ul className="mr-4">
                        {cities.map(({ name }: any) => {
                          return <li className="mt-1">{name}</li>;
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeoFilter;
function async() {
  throw new Error('Function not implemented.');
}
