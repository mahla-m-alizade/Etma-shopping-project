import { memo } from 'react';
import ColorFilterProducts from './ColorFilterProducts';
import MultiSelectFilter from './MultiSelectFilter';

const FilterProductSection = memo(
  ({ productsFilter, handleProductsFilter, filters }) => {
    return (
      <form className="hidden lg:block border rounded-lg border-gray-300 py-8 px-4">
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
