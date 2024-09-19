const ToggleFilter = ({
  mainTitle = 'قیمت',
  productListParam: { isExist },
  handleProductListParam
}: any) => {
  return (
    <div className="border-t border-gray-200 pb-4">
      <div className="pt-2" id="filter-section-mobile-0">
        <div className={`space-y-1 mt-4 max-h-28`}>
          <div className="flex items-center justify-between">
            <span className="ml-3 text-sm font-extrabold text-gray-900 dark:text-gray-300">
              {mainTitle}
            </span>
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                value={isExist}
                onClick={(e) => handleProductListParam('isExist', !isExist)}
                className="sr-only peer"
              />
              <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:-translate-x-full rtl:peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToggleFilter;
