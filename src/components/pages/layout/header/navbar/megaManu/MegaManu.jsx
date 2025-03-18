
// 'use client';
// import { getCategories } from '@/api/apis';
// import CategoryItem from '@/components/pages/category/CategoryListItem';
// import useFetch from '@/hooks/useFetch';
// import { usePersistentState } from '@/hooks/usePersistentState';
// import { categorySlice } from '@/utils/utils';
// import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
// import { useState } from 'react';
// import { HiOutlineChevronDown } from 'react-icons/hi';
// import MegaMnuSection from './MegaMnuSection';
// //-----------------
// import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';
// import Link from 'next/link';

// const MegaManu = () => {
//   const [selectedCategoryId, setSelectedCategoryId] = useState(0);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const { value: businessId } = usePersistentState('businessId');
//   const { data: categoryList } = useFetch(getCategories, { businessId });

//   //-------------------------------------------

//   const [parentIds, setParentIds] = useState([]);
//   const [clickedTitle, setClickedTitle] = useState('');
//   const [activeId, setActiveId] = useState(0);
//   // const { value: businessId } = usePersistentState('businessId');
//   // const { data: categoryList } = useFetch(getCategories, { businessId });
//   // const filteredCategoryList = categorySlice(
//   //   categoryList,
//   //   parentIds.length + 1,
//   //   activeId
//   // );

//   console.log('headerDesktop==categoryList===>', categoryList);
//   console.log(
//     'headerDesktop== categorySlice ===>',
//     categorySlice(categoryList, 1, 0)
//   );
//   console.log('headerDesktop== parentIds.length ===>', parentIds.length + 1);
//   // console.log('headerDesktop== filteredCategoryList ===>', categorySlice(categoryList, 2, 20));
//   // console.log(
//   //   'headerDesktop== filteredCategoryList ===>',
//   //   filteredCategoryList
//   // );

//   return (
//     <div
// id="mega-menu"
// className="items-center  hidden w-full sm:flex gap-2 sm:w-auto sm:order-1 h-10"
//     >
//       <Menu
//         open={isMenuOpen}
//         handler={() => setIsMenuOpen((prev) => !prev)}
//         offset={{ mainAxis: 20 }}
//         placement="bottom-end"
//         lockScroll={true}
//       >
//         <MenuHandler>
//           <div
//             className="w-full flex cursor-pointer text-xs lg:text-md items-center py-1 px-2 gap-1 h-10"
//             onClick={() => setIsMenuOpen((prev) => !prev)} // هنگام کلیک روی "دسته‌بندی" باز و بسته شود
//           >
//             دسته بندی
//             <HiOutlineChevronDown
//               strokeWidth={2.5}
//               className={` transition-transform cursor-pointer ${isMenuOpen ? 'rotate-180' : ''}`}
//             />
//           </div>
//         </MenuHandler>
//         <MenuList className="!top-[80px] w-8/12 max-xl:w-9/12 max-lg:w-full max-sm:hidden p-0 focus:border-none shadow-xl rounded-md !z-[9999]">
//           <div
//             className="flex flex-row w-full min-h-96 hover:border-none active:border-none !z-50"
//             tabIndex={1}
//           >
//             {/* <ul className="text-center flex flex-col gap-1 z-10">
//               {parentIds.length > 0 && (
//                 <Link
//                   className="w-full flex flex-row gap-2 cursor-pointer hover:text-primary"
//                   onClick={() => {
//                     setParentIds((prevIds) => [...prevIds.slice(0, -1)]);
//                     setActiveId(parentIds[parentIds.length - 1] || 0);
//                   }}
//                   href={`/category/${activeId}`}
//                 >
//                   <div className="h-4 w-4 mt-1 text-gray-500">
//                     <HiOutlineChevronRight />
//                   </div>
//                   <Link href={``} className="text-thin text-gray-500">
//                     {clickedTitle}
//                   </Link>
//                 </Link>
//               )}
//               {filteredCategoryList?.map(({ title, id, parentId }) => (
//                 <li
//                   className="cursor-pointer"
//                   key={id}
//                   onClick={(event) => {
//                     if (parentIds.length > 1) {
//                     } else {
//                       event.stopPropagation();
//                       setParentIds((prevIds) => [...prevIds, +parentId]);
//                       setActiveId(id);
//                       setClickedTitle(title);
//                     }
//                   }}
//                 >
//                   <Link
//                     href={`/category/${id}`}
//                     className="text-right flex align-middle items-start text-black hover:text-primary cursor-pointer justify-between"
//                   >
//                     <p className="text-sm hover:text-primary">{title}</p>
//                     <div className="w-3 mt-2 ml-2">
//                       <HiOutlineChevronLeft />
//                     </div>
//                   </Link>
//                 </li>
//               ))}
//             </ul> */}

//             <div className="w-1/5 max-lg:w-2/6 bg-primary p-5 rounded-r-md z-50">
//               <ul
//                 className="gap-y-10 pt-500"
//                 aria-labelledby="mega-menu-dropdown-button"
//               >
//                 {categorySlice(categoryList, 1, 0)?.map(
//                   ({ title, id }, key) => (
//                     // <CategoryItem
//                     //   key={key}
//                     //   title={title}
//                     //   id={id}
//                     //   isIconAfter={true}
//                     //   onMouseEnter={() => {
//                     //     setSelectedCategoryId(id);
//                     //   }}
//                     // />

//                     <CategoryItem
//                       key={key}
//                       title={title}
//                       id={id}
//                       isIconAfter={true}
//                       onMouseEnter={() => setSelectedCategoryId(id)}
//                       onClick={(e) => {
//                         e.stopPropagation(); // جلوگیری از بسته شدن منو
//                       }}
//                     />
//                   )
//                 )}
//               </ul>
//             </div>
//             <div
//               id=""
//               className="flex-1 grid grid-cols-4 md:grid-cols-6 bg-white rounded-l-md hover:border-none active:border-none z-50"
//             >
//               {categorySlice(categoryList, 2, selectedCategoryId)?.map(
//                 ({ title, id }) => (
//                   <MegaMnuSection
//                     id={id}
//                     title={title}
//                     key={id}
//                     categoryList={categoryList}
//                   />
//                 )
//               )}
//             </div>
//           </div>
//         </MenuList>
//       </Menu>
//     </div>
//   );
// };

// export default MegaManu;
// =================================================================================================================================
'use client';
import { getCategories } from '@/api/apis';
import CategoryItem from '@/components/pages/category/CategoryListItem';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { categorySlice } from '@/utils/utils';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useState } from 'react';

import { HiOutlineChevronDown, HiOutlineChevronLeft } from 'react-icons/hi';
import Link from 'next/link';

const MegaMenu = () => {
  const [parentIds, setParentIds] = useState([]);
  const [activeId, setActiveId] = useState(0);
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, { businessId });

  const step1Categories = categoryList?.filter((cat) => cat.step === 1);
  const step2Categories = categoryList?.filter((cat) => cat.step === 2);
  const step3Categories = categoryList?.filter((cat) => cat.step === 3);

  const nestedCategories = step2Categories?.map((cat) => ({
    ...cat,
    subCategories: step3Categories?.filter((sub) => sub.parentId === cat.id)
  }));

  return (
    <div
      id="mega-menu"
      className="items-center  hidden w-full sm:flex gap-2 sm:w-auto sm:order-1 h-10"
    >
      <Menu
        dismiss={{ itemPress: false }}
        animate={{ mount: { y: 0 }, unmount: { y: 25 } }}
        placement="bottom-end"
        lockScroll={true}
      >
        <MenuHandler>

          <div className="cursor-pointer flex items-center text-xs lg:text-md py-1 px-2 gap-1 h-10">
            دسته‌بندی
            <HiOutlineChevronDown strokeWidth={2.5} />
          </div>
        </MenuHandler>
        <MenuList className="w-8/12 max-xl:w-9/12 max-lg:w-full p-0 shadow-2xl rounded-md !z-[9999]">
          <div className="flex flex-row w-full min-h-96 z-50">
            <div className="w-1/5 max-lg:w-2/6 bg-primary text-gray-200 p-5 rounded-r-md z-50">
              {step1Categories?.map((cat) => (
                <div
                  key={cat.id}
                  className={`cursor-pointer p-2 ${
                    activeId === cat.id ? 'bg-gray-200 text-primary ' : ''
                  }`}
                  onMouseEnter={() => setActiveId(cat.id)}
                >
                  {cat.title}
                </div>
              ))}
            </div>

            <div className="flex-1 grid grid-cols-4 md:grid-cols-6 bg-white rounded-l-md z-50 p-5">
              {nestedCategories
                ?.filter((cat) => cat.parentId === activeId)
                ?.map((cat) => (
                  <div key={cat.id} className="p-2">
                    <h4 className="font-bold">{cat.title}</h4>
                    <ul className="text-sm text-gray-800 mt-2">
                      {cat.subCategories.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/category/${sub.id}`}
                          className="text-gray-600 text-sm"
                        >
                          <li className="mt-1 hover:text-black">{sub.title}</li>
                        </Link>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </MenuList>
      </Menu>
    </div>
  );
};

export default MegaMenu;
