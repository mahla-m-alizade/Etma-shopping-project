'use client';
import LoginModal from '@/components/pages/auth/LoginModal';
import { useAuth } from '@/context/authContext';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const AuthButton = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const { isLoggedIn, handleLogout } = useAuth();

  return (
<<<<<<< HEAD
    <div className="w-full h-full flex max-md:hidden gap-4">
=======
    <div className="w-full h-full hidden lg:flex max-md:hidden gap-4">
>>>>>>> cc2f1a1 (first commit-first branch)
      {isLoggedIn ? (
        <div className="flex flex-row cursor-pointer truncate rounded h-auto">
          <Menu open={openMenu} handler={setOpenMenu} placement="bottom">
            <MenuHandler>
              <div>
                <Image
                  alt=""
                  width={50}
                  height={50}
                  src="/images/user/user.png"
                  className="h-8 w-8 rounded-full bg-gray-50"
                />
              </div>
            </MenuHandler>
            <MenuList className="min-h-24 min-w-[200px] shadow-xl !top-[97px]">
              <div className="w-full px-4 focus-visible:outline-none">
                <div className="flex w-full align-center justify-start gap-2 flex-col text-gray-600">
<<<<<<< HEAD
                  <Link href={`/dashboard/account`}>
                    <p className="max-h-4 mt-2 cursor-pointer">حساب کاربری</p>
                  </Link>
                  <Link href="#">
=======
                  <Link to={`/profile`}>
                    <p className="max-h-4 mt-2 cursor-pointer">حساب کاربری</p>
                  </Link>
                  <Link to="#">
>>>>>>> cc2f1a1 (first commit-first branch)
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
        <div className="h-full">
          <Button
            variant="text"
<<<<<<< HEAD
            className="flex items-center justify-center border font-bold text-sm border-gray-300 pb-4  text-gray-500 "
=======
            className="flex p-auto items-center justify-center border font-bold text-sm border-gray-300 py-2 px-4 text-gray-500 "
>>>>>>> cc2f1a1 (first commit-first branch)
            onClick={() => setOpen(true)}
          >
            ورود | ثبت‌نام{' '}
          </Button>
        </div>
      )}
      <LoginModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default AuthButton;
