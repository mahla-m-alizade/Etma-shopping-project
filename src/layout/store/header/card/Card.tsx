'use client';
import CardIcon from '@/assets/icons/CartIcon';
import Drawer from '@/components/common/Drawer';
import { useState } from 'react';
import CardContent from './CardContent';
import CardCount from './CardCount';
import Modal from '@/components/common/Modal';

const Card = () => {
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
                  <CardCount />
                  <CardIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-32"></div>
      </div>
      {isModalOpen && (
        <Modal handleOpen={() => setModalOpen(false)}>
          <div
            id="mega-menu-dropdown"
            className="absolute z-50 top-[6.5rem] left-48 w-2/12 text-sm border border-gray-100 shadow-lg bg-white px-5 py-3 min-h-60 hidden lg:block"
          >
            <CardContent isDrawer={false} />
          </div>
        </Modal>
      )}
      <Drawer
        title="سبد خرید"
        handleOpen={() => setModalOpen(false)}
        isOpen={isModalOpen}
      >
        <CardContent isDrawer />
      </Drawer>
    </div>
  );
};

export default Card;
