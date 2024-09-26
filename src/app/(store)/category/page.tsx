'use client';

import ProductSlider from '@/components/product/ProductSlider';

export default function Store() {
  const productGroup = [
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    }
  ];

  return (
    <div className="flex flex-col justify-center mx-4 lg:mx-44">
      <div className="w-full">
        <div className="flex items-baseline justify-between border-b border-gray-200 lg:pb-6 lg:pt-12 pt-8">
          <h1 className="text-lg lg:text-2xl font-bold tracking-tight text-cyan-800 mt-0">
            گروه
          </h1>
        </div>
        <div className="mt-4">
          <ProductSlider
            title="دسته بندی نوع اول"
            productGroup={productGroup}
          />
          <ProductSlider
            title="دسته بندی نوع دوم"
            productGroup={productGroup}
          />
          <ProductSlider
            title="دسته بندی نوع سوم"
            productGroup={productGroup}
          />
        </div>
      </div>
    </div>
  );
}
