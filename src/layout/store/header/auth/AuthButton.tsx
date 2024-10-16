'use client';
import LoginModal from '@/components/modal/LoginModal';
import useAuth from '@/hooks/useAuth';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import Link from 'next/link';
import { useState } from 'react';
import { HiOutlineUserCircle } from 'react-icons/hi';

const AuthButton = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [isOpen, handleOpen] = useState(false);
  const isAuthenticated = useAuth();

  const handleSignOut = () => {
    document.cookie = `tokens=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = `authToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = `sessionId=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = `csrfToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  };

  return (
    <div className="w-full h-full flex max-sm:hidden gap-4">
      {isAuthenticated ? (
        <div className="flex flex-row cursor-pointer truncate rounded h-auto">
          <Menu open={openMenu} handler={setOpenMenu} placement="bottom">
            <MenuHandler>
              <div>
                <HiOutlineUserCircle
                  size={35}
                  className="h-auto text-gray-100  hover:text-white mt-2"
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
                    <p
                      className="max-h-4 mt-2"
                      onClick={() => {
                        handleSignOut();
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
            className="border border-white w-16 h-10 text-white text-sm font-extralight p-0"
            onClick={() => handleOpen(true)}
          >
            ورود
          </Button>
        </div>
      )}
      <LoginModal
        isOpen={isOpen}
        handleOpen={(value: boolean | ((prevState: boolean) => boolean)) =>
          handleOpen(value)
        }
      />
    </div>
  );
};

export default AuthButton;
