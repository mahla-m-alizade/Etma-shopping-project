import { FaFilter } from 'react-icons/fa';
import FiltersComponent from './FiltersComponent';

export const FilterDesktop = ({ onFilterChange }) => {
  return (
    <div className="p-4 bg-white rounded-md w-full border border-gray-300 mt-14">
      <div className="text-sm font-semibold mb-4 text-gray-700 flex flex-row">
        <FaFilter />
        فیلترها
      </div>
      <FiltersComponent onFilterChange={onFilterChange} />
    </div>
  );
};
