'use client';
import CardIcon from '@/components/base/icons/CartIcon';
import { Drawer, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import CardContent from './CardContent';
import CardCount from './CardCount';
import ImgShop from 'public/images/product-image.jpg';

const cartItems = [
  {
    id: 1,
    src: ImgShop,
    itemTitle: 'پیراهن',
    priceItem: 123000,
    count: 12
  },
  {
    id: 2,
    src: ImgShop,
    itemTitle: 'پیراهن',
    priceItem: 123000,
    count: 12
  },
  {
    id: 3,
    src: ImgShop,
    itemTitle: 'پیراهن',
    priceItem: 123000,
    count: 12
  },
  {
    id: 4,
    src: ImgShop,
    itemTitle: 'پیراهن',
    priceItem: 123000,
    count: 12
  }
  // {
  //   id: 5,
  //   src: ImgShop,
  //   itemTitle: 'پیراهن',
  //   priceItem: 123000,
  //   count: 12
  // }
];

const Card = () => {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  const openDrawer = () => {
    setOpen(true);
  };
  const closeDrawer = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (open) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [open]);

  return (
    <div className="w-full z-50 hidden lg:flex">
      <div className="">
        <div className="flex h-0 justify-center">
          <div className="relative top-0 ">
            <div className="flex flex-row cursor-pointer truncate p-2 rounded">
              <div
                className="flex items-center space-x-3 w-full pb-4 sm:hidden"
                onClick={openDrawer}
              >
                <div slot="icon" className="relative">
                  <CardCount count={48} />
                </div>
              </div>
              <Menu
                open={openMenu}
                handler={setOpenMenu}
                placement="bottom-start"
                dismiss={{
                  itemPress: false
                }}
              >
                <MenuHandler>
                  <div className="flex items-center space-x-3 w-full max-md:pb-5 max-sm:hidden ">
                    <div slot="icon" className="relative">
                      <CardCount count={7} />
                    </div>
                  </div>
                </MenuHandler>
                <MenuList className="h-auto !z-[9999] min-w-[500px] shadow-2xl !top-[97px]  ">
                  <div className="w-full z-50 px-1 focus-visible:outline-none">
                    <CardContent
                      openMenu={openMenu}
                      setOpenMenu={setOpenMenu}
                      open={open}
                      setOpen={setOpen}
                      cartItems={cartItems}
                    />
                  </div>
                </MenuList>
              </Menu>
            </div>
          </div>
        </div>
        <div className="h-14"></div>
      </div>
      <Drawer
        placement="bottom"
        open={open}
        onClose={closeDrawer}
        className={`bg-white fixed sm:hidden  ${open ? '!max-h-[80vh] !h-[80vh] p-10 !z-[9999] rounded-t-xl bottom-0 !w-full' : ''}`}
        overlayProps={{
          className: ' !z-[9999] '
        }}
      >
        <CardContent
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          open={open}
          setOpen={setOpen}
        />
      </Drawer>
    </div>
  );
};

export default Card;
