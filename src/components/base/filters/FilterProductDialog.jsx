import FilterContainerProductList from '@/components/pages/product-list/FilterContainerProductList';
import { IoMdClose } from 'react-icons/io';
import ColorFilterProducts from './ColorFilterProducts';
import GeoFilter from './GeoFilter';
import MultiSelectFilter from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductDialog = ({
  productsInfo,
  handleProductsInfo,
  filters,
  handleOpenDialog
}) => {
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
              mainTitle="فقط محصولات موجود"
              value={productsInfo.isExist}
              handleProductsInfo={() =>
                handleProductsInfo('isExist', !productsInfo.isExist)
              }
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
        </div>
      </div>
    </div>
  );
};

export default FilterProductDialog;
