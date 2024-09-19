import ColorFilter from './ColorFilter';

const ColorFilterProducts = ({
  mainTitle = 'رنگ',
  productListParam,
  handleProductListParam,
  items
}: any) => {
  return (
    <div className="border-t border-gray-200 pb-4">
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white pt-3  text-gray-700"
          aria-controls="filter-section-mobile-0"
          aria-expanded="false"
        >
          <span className="text-sm font-extrabold">{mainTitle}</span>
        </button>
      </h3>
      <div className="pt-2 flex gap-4 text-gray-500">
        <ColorFilter
          title=""
          items={items}
          handleProductListParam={handleProductListParam}
          productListParam={productListParam}
        />
      </div>
    </div>
  );
};

export default ColorFilterProducts;
