import { IoMdClose } from 'react-icons/io';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductDialog = ({
  productListParam,
  handleProductListParam,
  filters,
  handleOpenDialog
}: any) => {
  return (
    <div
      className="z-40 h-full md:hidden bg-white fixed inset-0 py-8 px-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="text-gray-700 flex flex-row justify-between"
        aria-hidden="true"
      >
        <div>فیلتر محصولات</div>
        <div>
          <IoMdClose onClick={() => handleOpenDialog()} />
        </div>
      </div>
      <div className="flex">
        <div className="relative ml-auto flex h-full w-full md:max-w-xs flex-col overflow-y-auto md:py-4 md:pb-12">
          <form className="rounded-lg py-8 px-4">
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
