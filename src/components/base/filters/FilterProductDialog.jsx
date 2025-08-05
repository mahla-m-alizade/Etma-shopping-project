import FilterContainerProductList from '@/components/pages/product-list/FilterContainerProductList';
import { IoMdClose } from 'react-icons/io';
import ColorFilterProducts from './ColorFilterProducts';
import MultiSelectFilter from './MultiSelectFilter';
import MultiSelectGeoFilter from './MultiSelectGeoFilter';
import PriceFilter from './PriceFilter';
import SortFilterProduct from './SortFilter';
import ToggleFilter from './ToggleFilter';

const FilterProductDialog = ({
  productsFilter,
  handleProductsFilter,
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
              productsFilter={productsFilter}
              handleProductsFilter={handleProductsFilter}
            />
            <FilterContainerProductList
              mainTitle="موقعیت"
              productsFilter={productsFilter}
              handleProductsFilter={handleProductsFilter}
            >
              <MultiSelectGeoFilter />
            </FilterContainerProductList>
            <PriceFilter
              mainTitle="قیمت"
              productsFilter={productsFilter}
              handleProductsFilter={handleProductsFilter}
            />
            <ToggleFilter
              mainTitle="فقط محصولات موجود"
              value={productsFilter.isExist}
              handleProductsFilter={() =>
                handleProductsFilter('isExist', !productsFilter.isExist)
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
        </div>
      </div>
    </div>
  );
};

export default FilterProductDialog;
