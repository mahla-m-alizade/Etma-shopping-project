import { memo } from 'react';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductSection = memo(
  ({ productListParam, handleProductListParam, filters }: any) => {
    return (
      <form className="hidden lg:block border rounded-lg border-gray-300 py-8 px-4">
        <SortFilterProduct
          mainTitle="مرتب سازی"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <GeoFilter
          mainTitle="موقعیت"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <PriceFilter
          mainTitle="قیمت"
          productListParam={productListParam}
          handleProductListParam={handleProductListParam}
        />
        <ToggleFilter
          title="فقط محصولات موجود"
          value={productListParam.isExist}
          handleCheck ={(value: any) => {
            handleProductListParam('isExist', !value);
          }}
          hasBorder
        />
        {filters?.map(
          ({ ID, title, setDetail, selectableValues, typeInput }: any) => {
            const items = setDetail?.filter((detail: { ID: any }) =>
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
