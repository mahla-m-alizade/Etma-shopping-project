const ToggleFilter = ({
  title = 'فقط محصولات موجود',
  value = false,
  handleCheck,
  hasBorder = false
}) => {
  return (
    <div className={hasBorder ? 'border-t border-gray-200 py-4' : ''}>
      <div className="" id="filter-section-mobile-0">
        <div className="max-h-28">
          <div className="flex items-center justify-between">
            {title && (
              <span className="ml-3 text-sm font-extrabold text-gray-900 dark:text-gray-300">
                {title}
              </span>
            )}
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={value}
                onChange={() => handleCheck(!value)}
                className="sr-only peer"
                checked={!!value}
              />
              <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:-translate-x-full rtl:peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToggleFilter;
