'use client';

import { useBasket } from '@/context/basketContext';
import { amountFormatter } from '@/utils/utils';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { CgSpinner } from 'react-icons/cg';
import NavbarCardItem from './CardItem';

const CardContent = ({ openMenu, setOpenMenu, open, setOpen }) => {
  const router = useRouter();
  const { basketData, handleDeleteBasket } = useBasket();
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const totalPrice = useMemo(() => {
    if (!basketData || !Array.isArray(basketData)) return 0;
    return basketData.reduce(
      (sum, item) =>
        sum + Number(item.data?.price || 0) * Number(item.data?.count || 0),
      0
    );
  }, [basketData]);

  const handleCheckout = async () => {
    if (!basketData || basketData.length === 0) return;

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
      <div className="w-full h-[calc(100vh-200px)] overflow-y-auto">
        {!basketData || basketData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <p className="text-lg">سبد خرید شما خالی است</p>
          </div>
        ) : (
          basketData.map((item) => (
            <NavbarCardItem
              key={item.id}
              id={item.id}
              src={item.data?.picture}
              itemTitle={item.data?.name}
              priceItem={item.data?.price}
              count={item.data?.count}
              onDelete={() => handleDeleteBasket(item.id)}
            />
          ))
        )}
      </div>
      <div className="w-full h-20 border-t border-gray-200 flex flex-col justify-center items-center">
        <div className="w-full flex justify-between items-center px-4">
          <div className="flex gap-1">
            <p className="text-gray-800">جمع کل:</p>
            <p className="text-gray-800">{amountFormatter(totalPrice)}</p>
            <p className="font-light text-[10px]">تومان</p>
          </div>
          <button
            className={`bg-primary text-white px-4 py-2 rounded-lg ${
              !basketData || basketData.length === 0
                ? 'opacity-50 cursor-not-allowed'
                : ''
            }`}
            onClick={handleCheckout}
            disabled={!basketData || basketData.length === 0 || isLoading}
          >
            {isLoading ? (
              <CgSpinner className="w-5 h-5 animate-spin mx-auto" />
            ) : (
              'پرداخت'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardContent;
