import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductDialog = ({
  productListParam,
  handleProductListParam,
  filters
}: any) => {
  return (
    <div className="relative z-40 lg:hidden" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black bg-opacity-25"
        aria-hidden="true"
      ></div>
      <div className="fixed inset-0 z-40 flex">
        <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl">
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
              mainTitle="فقط محصولات موجود"
              value={productListParam.isExist}
              handleProductListParam={(value: any) => {
                handleProductListParam('isExist', !value);
              }}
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
        </div>
      </div>
    </div>
  );
};

export default FilterProductDialog;
