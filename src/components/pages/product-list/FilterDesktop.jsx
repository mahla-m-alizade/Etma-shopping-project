import FiltersComponent from './FiltersComponent';

export const FilterDesktop = () => {
  return (
    <div className="p-4 bg-white shadow-xl shadow-gray-300 rounded-md w-full">
      <div className="text-sm font-semibold mb-4 text-gray-700">فیلترها</div>
      <FiltersComponent />
    </div>
  );
};
