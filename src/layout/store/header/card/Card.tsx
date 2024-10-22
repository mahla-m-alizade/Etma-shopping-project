'use client';
import CardIcon from '@/assets/icons/CartIcon';
// import Drawer from '@/components/common/Drawer';
import { Drawer, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import CardContent from './CardContent';
import CardCount from './CardCount';

const Card = () => {
  const [open, setOpen] = useState(false);

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);
  const [openMenu, setOpenMenu] = useState(false);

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
    <div className="w-full">
      <div className="md:p-3">
        <div className="flex h-0 justify-center">
          <div className="relative top-0">
            <div className="flex flex-row cursor-pointer truncate p-2 pt-3 rounded">
              <div
                className="flex items-center space-x-3 w-full pb-4 sm:hidden"
                onClick={openDrawer}
              >
                <div slot="icon" className="relative">
                  <CardCount />
                  <CardIcon />
                </div>
              </div>
              <Menu
                open={openMenu}
                handler={setOpenMenu}
                placement="bottom-start"
                dismiss={{
                  itemPress: false,
                }}
              >
                <MenuHandler>
                  <div className="flex items-center space-x-3 w-full max-md:pb-5 max-sm:hidden">
                    <div slot="icon" className="relative">
                      <CardCount />
                      <CardIcon />
                    </div>
                  </div>
                </MenuHandler>
                <MenuList
                  className="min-h-60 min-w-[300px] shadow-xl !top-[97px]"
                  placeholder={undefined}
                  onPointerEnterCapture={(event: any) =>
                    console.log('Pointer enter capture:', event)
                  }
                  onPointerLeaveCapture={(event: any) =>
                    console.log('Pointer leave capture:', event)
                  }
                >
                  <div className="w-full px-4 focus-visible:outline-none">
                    <CardContent />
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
        className={` bg-white fixed mb-20 ${open && '!h-fit !max-h-fit p-10 max-[300px]:p-4 !z-[9999] rounded-t-xl'} sm:hidden z-0`}
        placeholder={undefined}
        onPointerEnterCapture={(event: any) =>
          console.log('Pointer enter capture:', event)
        }
        onPointerLeaveCapture={(event: any) =>
          console.log('Pointer leave capture:', event)
        }
        overlayProps={{
          className: "custom-height !z-[9999]",
        }}
      >
        <CardContent />
      </Drawer>
    </div>
  );
};

export default Card;
