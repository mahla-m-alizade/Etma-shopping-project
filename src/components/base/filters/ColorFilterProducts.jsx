import { toggleItem } from '@/utils/utils';
import ColorFilter from './ColorFilter';

const ColorFilterProducts = ({
  title = 'رنگ',
  productsFilter,
  handleProductsFilter,
  items
}) => {
  return (
    <div className="border-t border-gray-200 pb-4">
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white pt-3 text-gray-700"
          aria-controls="filter-section-mobile-0"
          aria-expanded="false"
        >
          <span className="text-sm font-extrabold">{title}</span>
        </button>
      </h3>
      <div className="pt-2 flex gap-4 text-gray-500">
        <ColorFilter
          title=""
          items={items}
          handleItems={({ id }) => {
            handleProductsFilter(
              'selectedItems',
              toggleItem(productsFilter.selectedItems, id)
            );
          }}
          selectedItems={productsFilter.selectedItems}
        />
      </div>
    </div>
  );
};

export default ColorFilterProducts;
