'use client';

import { amountFormatter } from '@/utils/utils';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import NavbarCardItem from './CardItem';

const CardContent = ({ openMenu, setOpenMenu, open, setOpen, cartItems }) => {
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
      <div
        className={`w-full   ${cartItems?.length < 2 ? 'h-fit' : 'h-[calc(100vh-450px)] overflow-y-auto'}`}
      >
        {cartItems?.map((item) => (
          <NavbarCardItem
            key={item.id}
            src={item.src}
            itemTitle={item.itemTitle}
            priceItem={item.priceItem}
            count={item.count}
            id={item.id}
          />
        ))}
        {cartItems?.length === 0 && (
          <div className="flex flex-col p-5 items-center justify-center h-full text-gray-500">
            <p className="text-lg">سبد خرید شما خالی است</p>
          </div>
        )}
      </div>
      <div className="w-full h-20 border-t border-gray-200 flex flex-col justify-center items-center">
        <div className="w-full flex justify-between items-center px-4">
          <div className="flex gap-1">
            <p className="text-gray-800">جمع کل:</p>
            <p className="text-gray-800">{amountFormatter(0)}</p>
            <p className="font-light text-[10px]">تومان</p>
          </div>
          <button
            className="bg-primary text-white px-4 py-2 rounded-lg"
            disabled={cartItems?.length === 0}
            onClick={handleCheckout}
          >
            پرداخت
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardContent;
