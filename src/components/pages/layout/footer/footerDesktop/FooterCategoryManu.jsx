'use client';
import { getCategories } from '@/api/apis';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useQuery } from '@tanstack/react-query';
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
  const {
    data: categoryList = [],
    isLoading: loading,
    error
  } = useQuery({
    queryKey: ['categories', businessId],
    queryFn: () => getCategories({ businessId }),
    enabled: !!businessId
  });

  const renderList = (sectionTitle, items) => (
    <div key={sectionTitle}>
      <p className="text-right text-gray-700 text-base font-semibold mb-3">
        {sectionTitle}
      </p>
      <ul className="text-center flex flex-col gap-1">
        {items.map((item) => (
          <Link
            href={`/category/${item.id}`}
            key={`${sectionTitle}-${item.id}`}
          >
            <li className="text-right flex items-start">
              <p className="text-sm text-gray-500 mb-1 font-medium">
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
