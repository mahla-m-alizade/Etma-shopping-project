'use client';
import BellLogo from '@/components/base/icons/Bell';
import { useAuth } from '@/context/authContext';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LoginModal from '@/components/pages/auth/LoginModal';
import { useRouter } from 'next/navigation';
const Bell = () => {
  // const { isLoggedIn, handleLogout } = useAuth();
  const isLoggedIn = true;
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div className="w-10 h-10 flex items-center justify-center bg-gray-100 lg:bg-transparent rounded-full lg:pl-3 ">
      {isLoggedIn ? (
        <div className="h-auto m-auto">
          <Button
            className="p-0 m-0"
            variant="text"
            onClick={() => router.push('/profile/notification')}
          >
            <BellLogo />
          </Button>
        </div>
      ) : (
        <div className="h-full m-auto">
          <Button
            variant="text"
            className="flex items-center justify-center font-bold text-sm p-0  text-gray-500 "
            onClick={() => setOpen(true)}
          >
            <BellLogo />
          </Button>
        </div>
      )}
      <LoginModal open={open} setOpen={setOpen} />
    </div>
  );
};
export default Bell;
