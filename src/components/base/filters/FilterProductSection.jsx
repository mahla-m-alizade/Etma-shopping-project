import FilterContainerProductList from '@/components/pages/product-list/FilterContainerProductList';
import { memo } from 'react';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductSection = memo(
  ({ productListParam, handleProductListParam, filters }) => {
    return (
      <form className="hidden md:block border rounded-lg border-gray-300 py-8 px-4">
        <SortFilterProduct
          mainTitle="مرتب سازی"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <FilterContainerProductList
          mainTitle="موقعیت"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        >
          <GeoFilter />
        </FilterContainerProductList>
        <PriceFilter
          mainTitle="قیمت"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <ToggleFilter
          title="فقط محصولات موجود"
          value={productListParam.isExist}
          handleCheck={() =>
            handleProductListParam('isExist', !productListParam.isExist)
          }
          hasBorder
        />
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
                    productListParam={productListParam}
                    handleProductListParam={handleProductListParam}
                    items={items}
                  />
                )}
                {typeInput === 5 && (
                  <ColorFilterProducts
                    key={ID}
                    mainTitle={title}
                    productListParam={productListParam}
                    handleProductListParam={handleProductListParam}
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
