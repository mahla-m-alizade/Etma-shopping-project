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
//       id="mega-menu"
//       className="items-center  hidden w-full sm:flex gap-2 sm:w-auto sm:order-1 h-10"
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

// ==============================================================================================================

// import { useState, useEffect, useRef } from 'react';
// import { getCategories } from '@/api/apis';
// import CategoryItem from '@/components/pages/category/CategoryListItem';
// import useFetch from '@/hooks/useFetch';
// import { usePersistentState } from '@/hooks/usePersistentState';
// import { categorySlice } from '@/utils/utils';
// import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
// import { HiOutlineChevronDown } from 'react-icons/hi';
// import MegaMnuSection from './MegaMnuSection';

// const MegaManu = () => {
//   const [selectedCategoryId, setSelectedCategoryId] = useState(0);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const { value: businessId } = usePersistentState('businessId');
//   const { data: categoryList } = useFetch(getCategories, { businessId });

//   const menuRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setIsMenuOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   return (
//     <div ref={menuRef} className="relative">
//       <div
//         className="flex cursor-pointer text-xs lg:text-md items-center py-1 px-2 gap-1 h-10 bg-gray-200 rounded-md"
//         onClick={() => setIsMenuOpen((prev) => !prev)} // ✅ کنترل باز و بسته شدن
//       >
//         دسته بندی
//         <HiOutlineChevronDown
//           strokeWidth={2.5}
//           className={`transition-transform cursor-pointer ${isMenuOpen ? 'rotate-180' : ''}`}
//         />
//       </div>

//       {isMenuOpen && ( // ✅ فقط وقتی باز است نمایش داده شود
//         <div className="absolute top-full left-0 w-80 bg-white shadow-lg rounded-md z-50">
//           <ul className="p-4">
//             {categorySlice(categoryList, 1, 0)?.map(({ title, id }) => (
//               <li
//                 key={id}
//                 className="p-2 hover:bg-gray-100 cursor-pointer"
//                 onClick={(e) => e.stopPropagation()} // ✅ جلوگیری از بسته شدن منو
//               >
//                 {title}
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MegaManu;

// =======================================================================================================================================

'use client';
import { getCategories } from '@/api/apis';
import CategoryItem from '@/components/pages/category/CategoryListItem';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { categorySlice } from '@/utils/utils';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';
import MegaMnuSection from './MegaMnuSection';
//---------------------------------------------------------------------------------------
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';
import Link from 'next/link';

const MegaManu = () => {
  // const [selectedCategoryId, setSelectedCategoryId] = useState(20);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [parentIds, setParentIds] = useState([]);
  const [activeId, setActiveId] = useState(0);
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, { businessId });

  // console.log('headerDesktop==categoryList===>', categoryList);
  // console.log(
  //   'headerDesktop== categorySlice(categoryList, 1, 0) ===>',
  //   categorySlice(categoryList, 1, 0)
  // );
  console.log(
    'headerDesktop== categorySlice(categoryList,parentIds.length + 1 ,  activeId) ===>',
    categorySlice(categoryList, 2, activeId)
  );
  console.log(
    '========================================================================================'
  );
  console.log('activeId', activeId);
  console.log('parentIds', parentIds);

  return (
    <div
      id="mega-menu"
      className="items-center  hidden w-full sm:flex gap-2 sm:w-auto sm:order-1 h-10"
    >
      <Menu
        dismiss={{
          itemPress: false
        }}
        animate={{
          mount: { y: 0 },
          unmount: { y: 25 }
        }}
        placement="bottom-end"
        lockScroll={true}
      >
        <MenuHandler>
          <div className="w-full flex cursor-pointer text-xs lg:text-md items-center py-1 px-2 gap-1 h-10">
            دسته بندی
            <HiOutlineChevronDown
              strokeWidth={2.5}
              className={` transition-transform cursor-pointer ${isMenuOpen ? 'rotate-180' : ''}`}
            />
          </div>
        </MenuHandler>
        <MenuList className="!top-[85px] w-8/12 max-xl:w-9/12 max-lg:w-full max-sm:hidden p-0 focus:border-none shadow-2xl rounded-md !z-[9999]">
          <div
            className="flex flex-row w-full min-h-96 hover:border-none active:border-none !z-50"
            tabIndex={1}
          >
            <div className="w-1/5 max-lg:w-2/6 bg-primary p-5 rounded-r-md z-50">
              <ul
                className="gap-y-10 pt-500"
                aria-labelledby="mega-menu-dropdown-button"
              >
                {categorySlice(categoryList, 1, 0)?.map(
                  ({ title, id, parentId }, key) => (
                    <CategoryItem
                      key={key}
                      title={title}
                      id={id}
                      isIconAfter={true}
                      onClick={() => {
                        setParentIds((prevIds) => [...prevIds, +parentId]);
                        setActiveId(id);
                        setClickedTitle(title);
                      }}
                    />
                  )
                )}
              </ul>
            </div>
            <div
              id=""
              className="flex-1 grid grid-cols-4 md:grid-cols-6 bg-white rounded-l-md hover:border-none active:border-none z-50"
            >
              {/* <ul>
                {categorySlice(categoryList, 2, selectedCategoryId)?.map(
                  ({ title, id }) => (
                    <MegaMnuSection
                      id={id}
                      title={title}
                      key={id}
                      categoryList={categoryList}
                    />
                  )
                )}
              </ul> */}
            </div>
          </div>
        </MenuList>
      </Menu>
    </div>
  );
};

export default MegaManu;

// [
//   {
//     id: 5,
//     businessId: 1,
//     iconLink: 'https://iconplanet.app/preview/png/64/car--9903.png',
//     title: 'سواری',
//     orderBy: 0,
//     parentId: 0,
//     profileFormId: 1,
//     step: 1
//   },
//   {
//     id: 6,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'کامیون و تریلی',
//     orderBy: 0,
//     parentId: 0,
//     profileFormId: null,
//     step: 1
//   },
//   {
//     id: 8,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'موتور سیکلت',
//     orderBy: 0,
//     parentId: 0,
//     profileFormId: null,
//     step: 1
//   },
//   {
//     id: 10,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'ماشین آلات صنعتی',
//     orderBy: 0,
//     parentId: 0,
//     profileFormId: null,
//     step: 1
//   },
//   {
//     id: 11,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'ماشین آلان دریانوردی',
//     orderBy: 0,
//     parentId: 0,
//     profileFormId: null,
//     step: 1
//   },
//   {
//     id: 12,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'وانت و نیسان',
//     orderBy: 0,
//     parentId: 0,
//     profileFormId: null,
//     step: 1
//   },
//   {
//     id: 13,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'فروش',
//     orderBy: 0,
//     parentId: 5,
//     profileFormId: 2,
//     step: 2
//   },
//   {
//     id: 14,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'اجاره',
//     orderBy: 0,
//     parentId: 5,
//     profileFormId: null,
//     step: 2
//   },
//   {
//     id: 15,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'خدمات',
//     orderBy: 0,
//     parentId: 5,
//     profileFormId: null,
//     step: 2
//   },
//   {
//     id: 16,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'لوارم یدکی',
//     orderBy: 0,
//     parentId: 5,
//     profileFormId: null,
//     step: 2
//   },
//   {
//     id: 17,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'تعمیرگاه',
//     orderBy: 0,
//     parentId: 5,
//     profileFormId: null,
//     step: 2
//   },
//   {
//     id: 18,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'پزو',
//     orderBy: 0,
//     parentId: 13,
//     profileFormId: 3,
//     step: 3
//   },
//   {
//     id: 19,
//     businessId: 1,
//     iconLink:
//       'https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70',
//     title: 'بنز',
//     orderBy: 0,
//     parentId: 13,
//     profileFormId: 3,
//     step: 3
//   }
// ];
