'use client';
import ShoppingCardIcon from '@/assets/icons/CartIcon';
import Drawer from '@/components/common/Drawer';
import { useState } from 'react';
import ShoppingCardCount from './ShoppingCardCount';
import ShoppingCardContent from './shoppingCardContent';

const ShoppingCard = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  return (
    <div className="w-full">
      <div className="lg:p-3">
        <div className="flex h-0 justify-center">
          <div className="relative top-9">
            <div className="flex flex-row cursor-pointer truncate p-2 pt-3 rounded">
              <div
                className="flex items-center space-x-3 w-full"
                onClick={() => setModalOpen((prev) => !prev)}
              >
                <div slot="icon" className="relative">
                  <ShoppingCardCount />
                  <ShoppingCardIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-32"></div>
      </div>
      {isModalOpen && (
        <div
          id="mega-menu-dropdown"
          className="absolute z-10 top-[6.5rem] left-48 w-2/12 text-sm border border-gray-100 shadow-lg bg-white px-5 py-3 min-h-60 hidden lg:block"
        >
          <ShoppingCardContent isDrawer={false} />
        </div>
      )}
      <Drawer
        title="سبد خرید"
        handleModalOpen={() => setModalOpen(false)}
        isOpen={isModalOpen}
      >
        <ShoppingCardContent isDrawer />
      </Drawer>
    </div>
  );
};

export default ShoppingCard;
