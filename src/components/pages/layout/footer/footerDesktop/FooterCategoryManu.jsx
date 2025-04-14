// 'use client';
// import { getCategories } from '@/api/apis';
// import { LuCircle } from 'react-icons/lu';
// import useFetch from '@/hooks/useFetch';
// import { usePersistentState } from '@/hooks/usePersistentState';
// import Link from 'next/link';

// const CustomerService = [
//   { id: 1, title: 'پاسخ به پرسش‌های متداول' },
//   { id: 2, title: 'رویه‌های بازگرداندن کالا' },
//   { id: 3, title: 'شرایط استفاده' },
//   { id: 4, title: 'حریم خصوصی' },
//   { id: 5, title: 'گزارش باگ' }
// ];

// const ShoppingGuide = [
//   { id: 1, title: 'نحوه ثبت سفارش' },
//   { id: 2, title: 'رویه ارسال سفارش' },
//   { id: 3, title: 'شیوه‌های پرداخت' }
// ];

// const FooterCategoryManu = () => {
//   const { value: businessId } = usePersistentState('businessId');
//   const { data: categoryList } = useFetch(getCategories, { businessId });

//   return (
//     <div className="w-12/12 flex justify-between">
//       <div className="">
//         <p className="text-right mb-3">دسته بندی اصلی فروشگاه</p>
//         <ul className="text-center flex flex-col gap-1">
//           {categoryList?.slice(0, 6)?.map(({ title, id }) => (
//             <Link href={`/category/${id}`} key={id}>
//               <li className="text-right flex align-middle items-start">
//                 <p className="text-sm text-white hover:text-white mb-1">
//                   {title}
//                 </p>
//               </li>
//             </Link>
//           ))}
//         </ul>
//       </div>
//       <div className="">
//         <p className="text-right mb-3">خدمات مشتریان</p>
//         <ul className="text-center flex flex-col gap-1">
//           {CustomerService?.map(({ title, id }) => (
//             <Link href={`/category/${id}`} key={id}>
//               <li className="text-right flex align-middle items-start">
//                 <p className="text-sm text-white hover:text-white mb-1">
//                   {title}
//                 </p>
//               </li>
//             </Link>
//           ))}
//         </ul>
//       </div>
//       <div className="">
//         <p className="text-right mb-3"> راهنمای خرید از اتما</p>
//         <ul className="text-center flex flex-col gap-1">
//           {ShoppingGuide?.map(({ title, id }) => (
//             <Link href={`/category/${id}`} key={id}>
//               <li className="text-right flex align-middle items-start">
//                 <p className="text-sm text-white hover:text-white mb-1">
//                   {title}
//                 </p>
//               </li>
//             </Link>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default FooterCategoryManu;

// -------------------------------------------------------------------

'use client';
import { getCategories } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import Link from 'next/link';

const staticSections = [
  {
    title: 'خدمات مشتریان',
    items: [
      { id: 1, title: 'پاسخ به پرسش‌های متداول' },
      { id: 2, title: 'رویه‌های بازگرداندن کالا' },
      { id: 3, title: 'شرایط استفاده' },
      { id: 4, title: 'حریم خصوصی' },
      { id: 5, title: 'گزارش باگ' }
    ]
  },
  {
    title: 'راهنمای خرید از اتما',
    items: [
      { id: 1, title: 'نحوه ثبت سفارش' },
      { id: 2, title: 'رویه ارسال سفارش' },
      { id: 3, title: 'شیوه‌های پرداخت' }
    ]
  }
];

function FooterCategoryManu() {
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, { businessId });

  const renderList = (sectionTitle, items) => (
    <div key={sectionTitle}>
      <p className="text-right text-base font-medium mb-3">{sectionTitle}</p>
      <ul className="text-center flex flex-col gap-1">
        {items.map((item) => (
          <Link
            href={`/category/${item.id}`}
            key={`${sectionTitle}-${item.id}`}
          >
            <li className="text-right flex items-start">
              <p className="text-sm text-gray-300 mb-1 font-light">
                {item.title}
              </p>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="w-full flex justify-between">
      {renderList('دسته بندی اصلی فروشگاه', categoryList?.slice(0, 6) || [])}
      {staticSections.map((section) =>
        renderList(section.title, section.items)
      )}
    </div>
  );
}

export default FooterCategoryManu;
