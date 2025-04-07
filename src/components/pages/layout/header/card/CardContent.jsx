import { amountFormatter } from '@/utils/utils';
import NavbarCardItem from './CardItem';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

const itemsSell = [
  {
    src: '/images/product-image.jpg',
    itemTitle: ' تیشرت آبی ',
    priceItem: '120500'
  },
  {
    src: '/images/product-image.jpg',
    itemTitle: ' تیشرت قرمز ',
    priceItem: '130000'
  },
  {
    src: '/images/product-image.jpg',
    itemTitle: ' تیشرت بنفش ',
    priceItem: '145000'
  },
  {
    src: '/images/product-image.jpg',
    itemTitle: ' تیشرت بزرگ ',
    priceItem: '115000'
  },
  {
    src: '/images/product-image.jpg',
    itemTitle: ' تیشرت کوچیک ',
    priceItem: '105000'
  }
];

const CardContent = ({ openMenu, setOpenMenu, open, setOpen }) => {
  const router = useRouter();

  const totalPrice = useMemo(() => {
    return itemsSell.reduce((sum, item) => sum + Number(item.priceItem), 0);
  }, [itemsSell]);

  const handleCheckout = async () => {
    if (openMenu) {
      setOpenMenu(false);
      await new Promise((resolve) => setTimeout(resolve, 300));
      router.push('/checkout');
    }

    if (open) {
      setOpen(false);
      await new Promise((resolve) => setTimeout(resolve, 300));
      router.push('/checkout');
    }
  };

  return (
    <div
      className={`flex flex-col items-start h-auto sm:h-full min-w-full  gap-y-10`}
    >
      <div className="w-full overflow-y-scroll h-96 gap-y-4 divide-y divide-gray-100">
        {itemsSell?.map((item, index) => {
          return (
            <div key={index}>
              <NavbarCardItem
                src={item.src}
                itemTitle={item.itemTitle}
                priceItem={item.priceItem}
              />
            </div>
          );
        })}
      </div>
      <div className="bg-white px-4  text-center w-full">
        <div className="flex flex-row justify-between text-gray-800">
          <p>جمع کل:</p>
          <p>{`${amountFormatter(totalPrice)} تومان`}</p>
        </div>
        <div className="w-12/12 flex justify-center items-center">
          <button
            onClick={handleCheckout}
            className={`w-6/12 transition-all duration-300 font-semibold py-3 px-6 border bg-primary hover:bg-blue-600 hover:border-transparent rounded mt-4 text-white`}
          >
            تسویه حساب
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardContent;
