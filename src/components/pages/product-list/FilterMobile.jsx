import { Drawer } from '@material-tailwind/react';
import { useState } from 'react';
import { FaFilter } from 'react-icons/fa';
import FiltersComponent from './FiltersComponent';
import { HiOutlineX } from 'react-icons/hi';

export const FilterMobile = ({ onFilterChange }) => {
  const [openFilter, setOpenFilter] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpenFilter(true)}
        className="lg:hidden p-2 text-primary border-2 border-primary flex items-center"
      >
        <FaFilter />
      </button>
      <Drawer
        placement="bottom"
        open={openFilter}
        className={`bg-white mb-0 mt-6  ${openFilter ? '!h-auto !max-h-full  !z-50  rounded-t-2xl' : 'hidden'} `}
        overlayProps={{
          className: 'fixed !z-50'
        }}
      >
        <div className="flex flex-col">
          <div className="w-full h-16 ">
            <div className="flex justify-between items-center  w-full p-6">
              <div className="text-sm font-semibold sm:font-extrabold sm:text-base mb-4 text-gray-700">
                فیلترها
              </div>
              <div className="font-bold" onClick={() => setOpenFilter(false)}>
                <HiOutlineX size={24} />
              </div>
            </div>
          </div>
          <div className="w-full  max-h-[88vh] overflow-y-scroll px-8 pb-20 sm:pb-14">
            <FiltersComponent onFilterChange={onFilterChange} />
          </div>
        </div>
      </Drawer>
    </>
  );
};
