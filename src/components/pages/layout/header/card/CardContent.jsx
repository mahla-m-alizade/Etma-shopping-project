'use client';

import { amountFormatter } from '@/utils/utils';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import NavbarCardItem from './CardItem';
import ImgShop from 'public/images/product-image.jpg';

const CardContent = ({ openMenu, setOpenMenu, open, setOpen }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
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
    } finally {
      setIsLoading(false);
    }
  };

  if (!isClient) return null;

  return (
    <div className="w-full h-full flex flex-col">
      <div className="w-full h-[calc(100vh-400px)] overflow-y-auto">
        <NavbarCardItem
          src={ImgShop}
          itemTitle="پیراهن"
          priceItem={123000}
          count={12}
          id={12}
        />
        {/* <div className="flex flex-col items-center justify-center h-full text-gray-500">
          <p className="text-lg">سبد خرید شما خالی است</p>
        </div> */}
      </div>
      <div className="w-full h-20 border-t border-gray-200 flex flex-col justify-center items-center">
        <div className="w-full flex justify-between items-center px-4">
          <div className="flex gap-1">
            <p className="text-gray-800">جمع کل:</p>
            <p className="text-gray-800">{amountFormatter(0)}</p>
            <p className="font-light text-[10px]">تومان</p>
          </div>
          <button
            className="bg-primary text-white px-4 py-2 rounded-lg opacity-50 cursor-not-allowed"
            disabled={true}
          >
            پرداخت
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardContent;
