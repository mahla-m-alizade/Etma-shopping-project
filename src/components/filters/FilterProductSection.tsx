import { getFilters } from '@/api/endpoint';
import { useEffect, useState } from 'react';
import ColorFilterPorducts from './ColorFilterProducts';
import MultiSelectFilterProduct from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SelectFilterProduct from './SelectFilter';
import SortFilterProduct from './SortFilter';
import ColorFilterProducts from './ColorFilterProducts';

const FilterProductSection = ({
  selectedItems,
  minPrice,
  maxPrice,
  handleSelectedId,
  handleMinPrice,
  handleMaxPrice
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
  }, [selectedItems]);

  return (
    <form className="hidden lg:block">
      <SortFilterProduct />
      <PriceFilter
        minPrice={minPrice}
        maxPrice={maxPrice}
        handleMinPrice={handleMinPrice}
        handleMaxPrice={handleMaxPrice}
      />
      <SelectFilterProduct mainTitle="فقط محصولات موجود" />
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
};

export default FilterProductSection;
