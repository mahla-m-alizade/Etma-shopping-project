import FilterContainerProductList from '@/components/pages/product-list/FilterContainerProductList';
import { memo } from 'react';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductSection = memo(
  ({ productsInfo, handleProductsInfo, filters }) => {
    return (
      <form className="hidden md:block border rounded-lg border-gray-300 py-8 px-4">
        <SortFilterProduct
          mainTitle="مرتب سازی"
          productsInfo={productsInfo}
          handleProductsInfo={handleProductsInfo}
        />
        <FilterContainerProductList
          mainTitle="موقعیت"
          productsInfo={productsInfo}
          handleProductsInfo={handleProductsInfo}
        >
          <GeoFilter />
        </FilterContainerProductList>
        <PriceFilter
          mainTitle="قیمت"
          productsInfo={productsInfo}
          handleProductsInfo={handleProductsInfo}
        />
        <ToggleFilter
          title="فقط محصولات موجود"
          value={productsInfo.isExist}
          handleCheck={() =>
            handleProductsInfo('isExist', !productsInfo.isExist)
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
                    productsInfo={productsInfo}
                    handleProductsInfo={handleProductsInfo}
                    items={items}
                  />
                )}
                {typeInput === 5 && (
                  <ColorFilterProducts
                    key={ID}
                    mainTitle={title}
                    productsInfo={productsInfo}
                    handleProductsInfo={handleProductsInfo}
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
