
import { Drawer } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import { BaseSearchPhone } from './BaseSearchPhone';



//function
export default function PhoneSearch() {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('')


  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  const searchHandler = (e) => {
    setSearchValue(e.target.value)
  }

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
        <input
          type="search"
          id="default-search"
          className="p-3 px-10 w-full text-xs text-gray-900 bg-gray-100 lg:text-base rounded-md"
          placeholder="جستجو"
          autoComplete="off"
          required
          title="لطفا عبارت موردنظر خود را تایپ کنید"
        />
        <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-nonefont-medium px-1 py-2.5 text-xs lg:text-base">
          <IoIosSearch className=" text-primary " size={24} />
        </button>
      </div>
      <Drawer
        placement="bottom"
        open={open}
        onClose={closeDrawer}
        className={` bg-white   mb-0 mt-6  ${open ? '!max-h-screen  fixed p-5 z-50 rounded-t-xl' : 'hidden'} sm:hidden overflow-y-scroll `}
        overlayProps={{
          className: 'custom-height fixed z-50'
        }}
      >
        <BaseSearchPhone closeDrawer={closeDrawer} />
      </Drawer>
    </div>
  );
}
