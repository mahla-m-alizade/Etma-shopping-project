'use client';
import { HiOutlineUserCircle } from 'react-icons/hi';

import { useState } from 'react';
import AuthDropDown from './AuthDropDown';

const AuthButton = () => {
  const [isOpen, setOpen] = useState(false);
  return (
    <div className="w-full flex mt-2 max-sm:hidden">
      <div onClick={() => setOpen(true)}>
        <HiOutlineUserCircle
          size={31}
          className="h-8 text-gray-100  hover:text-white"
        />
      </div>
      <AuthDropDown isOpen={isOpen} setOpen={(prev: any) => setOpen(!prev)} />
    </div>
  );
};

export default AuthButton;
