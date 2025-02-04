// 'use client';
// import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
// import { useState } from 'react';
// import { IoIosSearch } from 'react-icons/io';
// import SearchResultContent from './SearchResultContent';

// export default function DesktopSearch() {
//   const [openMenu, setOpenMenu] = useState(false);
//   return (
//     <div className="max-sm:hidden">
//       <Menu
//         open={openMenu}
//         handler={setOpenMenu}
//         placement="bottom-start"
//         lockScroll={true}
//       >
//         <MenuHandler>
//           <div className="relative">
//             <div className="flex absolute inset-y-0 left-0 items-center pl-3 pointer-events-none">
//               <IoIosSearch className="text-primary" size={24} />
//             </div>
//             <input
//               type="search"
//               id="default-search"
//               className="p-3 pl-7 lg:pl-10 px-20 w-full text-xs text-gray-900 bg-gray-50 lg:text-base"
//               placeholder=""
//               required
//               title="لطفا عبارت موردنظر خود را تایپ کنید"
//             />
//             <button className="text-white absolute right-0.5 bottom-0.5 bg-primary focus:ring-4 focus:outline-nonefont-medium px-1.5 py-2.5 text-xs lg:text-base">
//               جستجو
//             </button>
//           </div>
//         </MenuHandler>
//         <MenuList
//           className="max-h-60 !top-[98px]  shadow-xl rounded-md w-[500px] max-lg:w-[300px] overflow-y-scroll  [&::-webkit-scrollbar]:w-2
//   [&::-webkit-scrollbar-track]:rounded-full
//   [&::-webkit-scrollbar-track]:bg-gray-100
//   [&::-webkit-scrollbar-thumb]:rounded-full
//   [&::-webkit-scrollbar-thumb]:bg-gray-300"
//         >
//           <SearchResultContent />
//         </MenuList>
//       </Menu>
//     </div>
//   );
// }


// ==========================================================================================================================================


// 'use client';
// import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
// import { useEffect, useState } from 'react';
// import { IoIosSearch } from 'react-icons/io';
// import SearchResultContent from './SearchResultContent';

// export default function DesktopSearch() {

//   const [openMenu, setOpenMenu] = useState(false);
//   const [searchValue, setSearchValue] = useState('')


//   const handleSearchChange = (e) => {
//     console.log('Input Value:', e.target.value);
//     setSearchValue(e.target.value);
//   };


//   useEffect(() => {
//     console.log('Search Value:', searchValue);
//   }, [searchValue]);



//   return (
//     <div className="max-sm:hidden">
//       <Menu
//         open={openMenu}
//         handler={setOpenMenu}
//         placement="bottom-start"
//         lockScroll={false} // این گزینه را غیرفعال کنید
//         disableAutoFocus={true} // اگر پشتیبانی می‌شود، اضافه کنید
//       >
//         <MenuHandler>
//           <div className="relative">
//             <input
//               type="search"
//               value={searchValue}
//               onChange={handleSearchChange}
//               id="default-search"
//               className="p-3 pl-7 lg:pl-10 px-20 w-full text-xs text-gray-900 bg-gray-100 lg:text-base rounded-md"
//               placeholder="جستجو"
//               autoComplete="off"

//             // required
//             // title="لطفا عبارت موردنظر خود را تایپ کنید"
//             />
//             <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-nonefont-medium px-1 py-2.5 text-xs lg:text-base">
//               <IoIosSearch className=" text-primary " size={24} />
//             </button>
//           </div>
//         </MenuHandler>
//         <MenuList
//           className="max-h-auto shadow-xl rounded-md w-[500px] max-lg:w-[300px] overflow-y-scroll  [&::-webkit-scrollbar]:w-2
//   [&::-webkit-scrollbar-track]:rounded-full
//   [&::-webkit-scrollbar-track]:bg-gray-100
//   [&::-webkit-scrollbar-thumb]:rounded-full
//   [&::-webkit-scrollbar-thumb]:bg-gray-300"
//         >

//           <SearchResultContent />
//         </MenuList>
//       </Menu>
//     </div>
//   );
// }
// ========================================================================================================


'use client';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import SearchResultContent from './SearchResultContent';
import ModalSearchDesktop from '@/components/base/modal/modalSearchDesktop';


export default function DesktopSearch() {

  const [openMenu, setOpenMenu] = useState(false);
  const [searchValue, setSearchValue] = useState('')
  const [open, setOpen] = useState(false)


  const handleSearchChange = (e) => {
    console.log('Input Value:', e.target.value);
    setSearchValue(e.target.value);
  };

  const handlerModal = () => {
    setOpen(() => setOpen(true))
  }



  return (
    <div className="max-sm:hidden">
      {
        !open && (
          <div className="relative" onClick={handlerModal}>
            <input
              type="search"
              id="default-search"
              className="p-3 pl-7 lg:pl-10 px-20 w-full text-xs text-gray-900 bg-gray-100 lg:text-base rounded-md"
              placeholder="جستجو"
              autoComplete="off"
            // required
            // title="لطفا عبارت موردنظر خود را تایپ کنید"
            />
            <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-nonefont-medium px-1 py-2.5 text-xs lg:text-base">
              <IoIosSearch className=" text-primary " size={24} />
            </button>
          </div>
        )
      }

      <ModalSearchDesktop open={open} setOpen={setOpen} />

    </div>
  );
}
