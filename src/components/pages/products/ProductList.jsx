'use client';

import { getProducts } from '@/api/endpoint';
import { useBusinessId } from '@/hooks/useBusinessId';
import useFetchOnce from '@/hooks/useFetch';
import { useParams } from 'next/navigation';
import ProductItem from './ProductItem';
import { useEffect, useState } from 'react';

const ProductList = ({
  productListParam: {
    selectedItems,
    minPrice,
    maxPrice,
    pageIndex,
    search,
    isExist,
    pageCount,
    country,
    province,
    city
  },
  isFilterProductDialogOpen,
  filters
}) => {
  const { categoryId } = useParams();
  const { businessId } = useBusinessId();
  const { data: productList } = useFetchOnce(getProducts, {
    CategoryID: +categoryId,
    SearchArray: selectedItems,
    MinAmount: minPrice,
    MaxAmount: maxPrice,
    Param: search,
    PageSelected: pageIndex,
    PageSize: pageCount,
    ExistStatus: +isExist,
    CountryArray: country,
    Province: province,
    CityArray: city,
    BusinessID: businessId
  });


  const [listItems, setListItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // function handleScroll() {
  //   if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight) return;
  //   console.log('Fetch more list items!');
  // }


  useEffect(() => {
    if (productList) {
      setLoading(false);
      setListItems(productList)
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);

    function handleScroll() {
      if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight) return;
      console.log('Fetch more list items!');

    }


  }, [productList]);

  console.log('window.innerHeight', window.innerHeight + document.documentElement.scrollTop);

  return (
    <div
      className={` mt-6 md:mt-0 grid gap-0 flex-grow ${isFilterProductDialogOpen
        ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4'
        }`}
    >
      {loading
        ?
        [...Array(30)].map((_, index) => (
          <div key={index} className="group  border-b border-r border-gray-200 p-2 py-6 relative flex flex-row sm:flex-col   hover:shadow-2xl">
            <div className="animate-pulse aspect-h-1 aspect-w-4 w-100 h-50 overflow-hidden rounded-sm bg-gray-200 md:aspect-none  md:h-32"></div>
            <div className="mt-4 space-y-2 ">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
        ))
        : listItems
          ?.sort((a, b) =>
            filters.byPrice ? a.price - b.price : b.price - a.price
          )
          ?.map(({ id, name, price, mainPhoto }, index) => (
            <ProductItem
              id={id}
              key={id}
              name={name}
              price={price}
              mainPhoto={mainPhoto}
              loading={loading}
            />
          ))}
    </div>
  );
};

export default ProductList;



// ==================================================================================================

// fainally change برای گرفتن دیتا به صورت فیتچ و بخش بخش


// 'use client';

// import { getProducts } from '@/api/endpoint';
// import { useBusinessId } from '@/hooks/useBusinessId';
// import { useParams } from 'next/navigation';
// import ProductItem from './ProductItem';
// import { useEffect, useState, useRef } from 'react';

// const ProductList = ({
//   productListParam: {
//     selectedItems,
//     minPrice,
//     maxPrice,
//     search,
//     isExist,
//     country,
//     province,
//     city
//   },
//   isFilterProductDialogOpen,
//   filters
// }) => {
//   const { categoryId } = useParams();
//   const { businessId } = useBusinessId();

//   // استیت‌ها برای مدیریت داده‌ها، صفحه‌بندی و وضعیت بارگذاری
//   const [products, setProducts] = useState([]);
//   const [pageIndex, setPageIndex] = useState(1);
//   const [isFetching, setIsFetching] = useState(false);
//   const [hasMore, setHasMore] = useState(true);

//   const observer = useRef(); // رفرنس برای مدیریت مشاهده آخرین آیتم

//   // تابع برای بارگذاری داده‌های بیشتر
//   const fetchMoreProducts = async () => {
//     if (isFetching || !hasMore) return;
//     setIsFetching(true);

//     try {
//       const data = await getProducts({
//         CategoryID: +categoryId,
//         SearchArray: selectedItems,
//         MinAmount: minPrice,
//         MaxAmount: maxPrice,
//         Param: search,
//         PageSelected: pageIndex,
//         PageSize: 10, // نمایش 10 مورد در هر صفحه
//         ExistStatus: +isExist,
//         CountryArray: country,
//         Province: province,
//         CityArray: city,
//         BusinessID: businessId
//       });
//       console.log(data);

//       setProducts((prevProducts) => [...prevProducts, ...data]);
//       setPageIndex((prevPage) => prevPage + 1);
//       if (data?.length < 10) setHasMore(false); // بررسی پایان لیست
//     } catch (err) {
//       console.error('Error fetching products:', err);
//     } finally {
//       setIsFetching(false);
//     }



//   };

//   // تنظیم Observer برای تشخیص اسکرول به آخر لیست
//   const lastProductRef = (node) => {
//     if (isFetching) return;
//     if (observer.current) observer.current.disconnect();
//     observer.current = new IntersectionObserver((entries) => {
//       if (entries[0].isIntersecting && hasMore) {
//         fetchMoreProducts();
//       }
//     });
//     if (node) observer.current.observe(node);
//   };

//   // بارگذاری اولیه داده‌ها
//   useEffect(() => {
//     fetchMoreProducts();
//   }, []);

//   return (
//     <div
//       className={`mt-6 md:mt-0 grid gap-0 flex-grow ${isFilterProductDialogOpen
//         ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3'
//         : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4'
//         }`}
//     >
//       {products.map(({ id, name, price, mainPhoto }, index) => {
//         if (products.length === index + 1) {
//           return (
//             <div ref={lastProductRef} key={id}>
//               <ProductItem
//                 id={id}
//                 name={name}
//                 price={price}
//                 mainPhoto={mainPhoto}
//               />
//             </div>
//           );
//         } else {
//           return (
//             <ProductItem
//               id={id}
//               key={id}
//               name={name}
//               price={price}
//               mainPhoto={mainPhoto}
//             />
//           );
//         }
//       })}

//       {isFetching && (
//         [...Array(10)].map((_, index) => (
//           <div
//             key={`loading-${index}`}
//             className="group border-b border-r border-gray-200 p-2 py-6 relative flex flex-row sm:flex-col hover:shadow-2xl"
//           >
//             <div className="animate-pulse aspect-h-1 aspect-w-4 w-100 h-50 overflow-hidden rounded-sm bg-gray-200 md:aspect-none md:h-32"></div>
//             <div className="mt-4 space-y-2">
//               <div className="h-4 bg-gray-300 rounded w-3/4"></div>
//               <div className="h-4 bg-gray-300 rounded w-1/2"></div>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default ProductList;
