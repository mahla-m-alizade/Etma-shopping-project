'use client';
import LoginModal from '@/components/pages/auth/LoginModal';
import { useAuth } from '@/context/authContext';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { HiOutlineUserCircle } from 'react-icons/hi';


const AuthButton = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const { isLoggedIn, handleLogout } = useAuth();


  console.log('isLoggedIn in store==>', isLoggedIn);

  return (
    <div className="w-full h-full flex max-sm:hidden gap-4">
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
                  <Link href={`/dashboard/profile`}>
                    <p className="max-h-4 mt-2">حساب کاربری</p>
                  </Link>
                  <Link href="#">
                    <p
                      className="max-h-4 mt-2"
                      onClick={() => {
                        handleLogout()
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
        <div className="h-full flex items-center">
          <Button
            variant="text"
            className="border-2 border-white w-16 font-bold h-10 text-white p-0"
            onClick={() => setOpen(true)}
          >
            ورود
          </Button>
        </div>
      )}
      <LoginModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default AuthButton;
