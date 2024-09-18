import { getFilters } from '@/api/endpoint';
import { memo, useEffect, useState } from 'react';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilterProduct from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SelectFilterProduct from './SelectFilter';
import SortFilterProduct from './SortFilter';

const FilterProductSection = memo(
  ({
    selectedItems,
    minPrice,
    maxPrice,
    handleSelectedId,
    handleMinPrice,
    handleMaxPrice,
    isExist,
    handleExist
  }: any) => {
    const [filters, setFilters] = useState([]);

    useEffect(() => {
      (async () => {
        try {
          const result = await getFilters();
          setFilters(result);
        } catch (error) {
          console.error('Error fetching filters:', error);
        }
      })();
    }, []);

    return (
      <form className="hidden lg:block">
        <SortFilterProduct />
        <GeoFilter mainTitle="موقعیت" />
        <PriceFilter
          minPrice={minPrice}
          maxPrice={maxPrice}
          handleMinPrice={handleMinPrice}
          handleMaxPrice={handleMaxPrice}
        />
        <SelectFilterProduct
          mainTitle="فقط محصولات موجود"
          isExist={isExist}
          handleExist={handleExist}
        />
        {filters?.map((item) => {
          let setDetail = [];
          let selectableValues = [];
          try {
            setDetail = JSON.parse(item.SetDetail);
            selectableValues = JSON.parse(item.SelectableValues);
          } catch (error) {
            console.error('Error parsing JSON:', error);
          }

          const items = setDetail?.filter((detail) =>
            selectableValues.includes(detail.ID)
          );

          return (
            <div key={item.ID}>
              {item.TypeInput === 6 && (
                <MultiSelectFilterProduct
                  key={item.ID}
                  mainTitle={item.Title}
                  selectedItems={selectedItems}
                  items={items}
                  handleSelectedId={handleSelectedId}
                />
              )}
              {item.TypeInput === 5 && (
                <ColorFilterProducts
                  key={item.ID}
                  mainTitle={item.Title}
                  selectedItems={selectedItems}
                  items={items}
                  handleSelectedId={handleSelectedId}
                />
              )}
            </div>
          );
        })}
      </form>
    );
  }
);

export default FilterProductSection;
