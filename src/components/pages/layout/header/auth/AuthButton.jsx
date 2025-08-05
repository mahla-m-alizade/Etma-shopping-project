'use client';
import LoginModal from '@/components/pages/auth/LoginModal';
import { useAuth } from '@/context/authContext';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { AiFillCaretDown } from 'react-icons/ai';
import { FiLogIn } from 'react-icons/fi';
import { FiUser } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HiOutlineLogin } from 'react-icons/hi';

const AuthButton = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const { isLoggedIn, handleLogout } = useAuth();

  return (
    <div className="w-auto h-full hidden lg:flex max-md:hidden gap-4">
      {isLoggedIn ? (
        <div className="flex flex-row cursor-pointer truncate rounded h-auto">
          <Menu open={openMenu} handler={setOpenMenu} placement="bottom">
            <MenuHandler>
              <div>
                <FiUser className="w-[24px] h-[24px]" />
                <AiFillCaretDown className="w-[14px] h-[18px] pr-0.5" />
              </div>
            </MenuHandler>
            <MenuList className="min-h-24 min-w-[200px] shadow-xl !top-[97px]">
              <div className="w-full px-4 focus-visible:outline-none">
                <div className="flex w-full align-center justify-start gap-2 flex-col text-gray-600">
                  <Link to={`/profile`}>
                    <p className="max-h-4 mt-2 cursor-pointer">حساب کاربری</p>
                  </Link>
                  <Link to="#">
                    <p
                      className="max-h-4 mt-2 cursor-pointer"
                      onClick={() => {
                        handleLogout();
                      }}
                    >
                      خروج
                    </p>
                  </Link>
                </div>
              </div>
            </MenuList>
          </Menu>
        </div>
      ) : (
        <div className="h-full flex border border-slate-200 px-4 items-center rounded-md py-2 ">
          <Button
            variant="text"
            className="flex p-auto items-center justify-center border-none w-full  text-sm p-0  ml-2 lg:ml-0 "
            onClick={() => setOpen(true)}
          >
            <div className="flex items-center justify-center relative grow whitespace-nowrap font-normal">
              <div className="flex ml-2">
                <HiOutlineLogin size={24} />
              </div>
              ورود | ثبت‌نام
            </div>
          </Button>
        </div>
      )}
      <LoginModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default AuthButton;
