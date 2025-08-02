import { Drawer } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import { BaseSearchPhone } from './BaseSearchPhone';
import InputTypeBase from '@/components/base/input/InputTypeBase';

export default function PhoneSearch() {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  const searchHandler = (e) => {
    setSearchValue(e.target.value);
  };

  useEffect(() => {
    if (open) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [open]);

  return (
    <div className="sm:hidden">
      <div className="relative" onClick={openDrawer}>
        <InputTypeBase
          type="text"
          id="default-search"
          className="p-3 px-10 w-full text-xs text-gray-900 bg-gray-100 lg:text-base rounded-md border-none"
<<<<<<< HEAD
          placeholder="جستجو"
          autoComplete="off"
        />
=======
          // placeholder="جستجو در اتما"
          autoComplete="off"
        />
        <label
          htmlFor="default-search"
          className="absolute top-1 right-10 text-md  text-gray-500 pointer-events-none flex gap-1 "
        >
          جستجو در <span className="text-primary font-bold text-lg">اتما</span>
        </label>
>>>>>>> cc2f1a1 (first commit-first branch)
        <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-none font-medium px-1 py-2.5 text-xs lg:text-base">
          <IoIosSearch className="text-gray-500" size={24} />
        </button>
      </div>
      <Drawer
        placement="bottom"
        open={open}
        onClose={closeDrawer}
        className={` bg-white   mb-0 mt-6  ${open ? '!max-h-screen  fixed p-5 z-50 rounded-t-xl' : 'hidden'} sm:hidden`}
        overlayProps={{
          className: 'fixed z-50'
        }}
      >
        <BaseSearchPhone closeDrawer={closeDrawer} />
      </Drawer>
    </div>
  );
}
