'use client';
import { HiOutlineUserCircle } from 'react-icons/hi';
import { useState } from 'react';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import Link from 'next/link';

const AuthButton = () => {
  const [isOpen, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div className="w-full flex mt-2 max-sm:hidden">
      <div className="flex flex-row cursor-pointer truncate p-2 pt-3 rounded">
        <Menu open={openMenu} handler={setOpenMenu} placement="bottom">
          <MenuHandler>
            <div>
              <HiOutlineUserCircle
                size={31}
                className="h-8 text-gray-100  hover:text-white"
              />
            </div>
          </MenuHandler>
          <MenuList
            className=" min-h-24 min-w-[200px] shadow-xl !top-[97px]"
            placeholder={undefined}
            onPointerEnterCapture={(event: any) =>
              console.log('Pointer enter capture:', event)
            }
            onPointerLeaveCapture={(event: any) =>
              console.log('Pointer leave capture:', event)
            }
          >
            <div className="w-full px-4 focus-visible:outline-none">
              <div className="flex w-full align-center justify-start gap-2 flex-col text-gray-600">
                <Link href={`/dashboard`}>
                  <p className="max-h-4 mt-2" onClick={() => {}}>
                    حساب کاربری
                  </p>
                </Link>
                <Link href="#">
                  <p className="max-h-4 mt-2">خروج</p>
                </Link>
              </div>
            </div>
          </MenuList>
        </Menu>
      </div>
    </div>
  );
};

export default AuthButton;
