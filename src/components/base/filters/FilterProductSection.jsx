import FilterContainerProductList from '@/components/pages/product-list/FilterContainerProductList';
import { memo } from 'react';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductSection = memo(
  ({ productsFilter, handleProductsFilter, filters }) => {
    return (
      <form className="hidden md:block border rounded-lg border-gray-300 py-8 px-4">
        {/* <SortFilterProduct
          mainTitle="مرتب سازی"
          productsFilter={productsFilter}
          handleProductsFilter={handleProductsFilter}
        />
        <FilterContainerProductList
          mainTitle="موقعیت"
          productsFilter={productsFilter}
          handleProductsFilter={handleProductsFilter}
        >
          <GeoFilter />
        </FilterContainerProductList>
        <PriceFilter
          mainTitle="قیمت"
          productsFilter={productsFilter}
          handleProductsFilter={handleProductsFilter}
        />
        <ToggleFilter
          title="فقط محصولات موجود"
          value={productsFilter.isExist}
          handleCheck={() =>
            handleProductsFilter('isExist', !productsFilter.isExist)
          }
          hasBorder
        /> */}
        {filters?.map(
          ({ ID, title, setDetail, selectableValues, typeInput }) => {
            const items = setDetail?.filter((detail) =>
              selectableValues.includes(detail.ID)
            );

            return (
              <div key={title}>
                {typeInput === 6 && (
                  <MultiSelectFilter
                    key={ID}
                    mainTitle={title}
                    productsFilter={productsFilter}
                    handleProductsFilter={handleProductsFilter}
                    items={items}
                  />
                )}
                {typeInput === 5 && (
                  <ColorFilterProducts
                    key={ID}
                    mainTitle={title}
                    productsFilter={productsFilter}
                    handleProductsFilter={handleProductsFilter}
                    items={items}
                  />
                )}
              </div>
            );
          }
        )}
      </form>
    );
  }
);

export default FilterProductSection;
