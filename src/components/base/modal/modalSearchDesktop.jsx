// 'use client';

// import {
//     Dialog,
//     DialogBackdrop,
//     DialogPanel
// } from '@headlessui/react';
// import { HiOutlineX } from 'react-icons/hi';
// import { IoIosSearch } from 'react-icons/io';
// import SearchResultContent from '@/components/pages/layout/header/search/SearchResultContent';
// import { useState } from 'react';

// export default function ModalSearch({
//     children,
//     open,
//     setOpen
// }) {


//     const [openMenu, setOpenMenu] = useState(false);
//     const [searchValue, setSearchValue] = useState('')


//     const handleSearchChange = (e) => {
//         setSearchValue(e.target.value);
//     };

//     const handlerModal = () => {
//         setOpen(() => setOpen(true))
//     }



//     return (
//         <Dialog open={open} onClose={setOpen} className="relative z-50">
//             <DialogBackdrop
//                 transition
//                 className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
//             />
//             <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
//                 <div className="flex w-full h-auto items-end justify-center  text-center sm:items-start ">
//                     <DialogPanel
//                         transition
//                         className="relative h-full  transform overflow-hidden   rounded-lg bg-white text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-5/12 sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
//                     >
//                         <div className="w-full h-auto">
//                             <div className="w-full flex justify-center">

//                                 <div
//                                     lockScroll={false}
//                                     disableAutoFocus={true}
//                                     className='w-full flex flex-col gap-y-4'
//                                 >
//                                     <div>
//                                         <div className='w-full' >
//                                             <input
//                                                 type="search"
//                                                 value={searchValue}
//                                                 onChange={handleSearchChange}
//                                                 id="default-search"
//                                                 className=" w-full text-xs text-gray-900 bg-white lg:text-base border-0 border-b-2 border-gray-900  focus:ring-0 focus:border-gray-900 "
//                                                 placeholder="جستجو"
//                                                 autoComplete="off"
//                                             />
//                                         </div>
//                                     </div>
//                                     <div className="w-full h-96 overflow-y-scroll" >
//                                         <div className="w-full overflow-y-scroll">
//                                             <SearchResultContent />
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </DialogPanel>
//                 </div>
//             </div>
//         </Dialog>
//     );
// }



'use client';

import { IoIosSearch } from 'react-icons/io';
import SearchResultContent from '@/components/pages/layout/header/search/SearchResultContent';
import { useState } from 'react';
import BaseSearchModal from '@/components/pages/layout/header/search/BaseSearchModal';
import { Drawer } from '@material-tailwind/react';


export default function modalSearchDesktop({ open, setOpen }) {

    const [searchValue, setSearchValue] = useState('');

    const handleSearchChange = (e) => {
        setSearchValue(e.target.value);
    };

    return (
        <BaseSearchModal open={open} setOpen={setOpen}>
            <div className="w-full h-auto">
                <div className="w-full flex justify-center">
                    <div className='w-full flex flex-col gap-y-4'>
                        <div>
                            <div className='w-full'>
                                <input
                                    type="search"
                                    value={searchValue}
                                    onChange={handleSearchChange}
                                    id="default-search"
                                    className="w-full text-xs text-gray-900 bg-white lg:text-base border-0 border-b-2 border-gray-900 focus:ring-0 focus:border-gray-900"
                                    placeholder="جستجو"
                                    autoComplete="off"
                                />
                            </div>
                        </div>
                        <div className="w-full h-96 overflow-y-scroll">
                            <div className="w-full overflow-y-scroll">
                                <SearchResultContent />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </BaseSearchModal>
    );
}

