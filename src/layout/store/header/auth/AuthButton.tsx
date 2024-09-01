'use client';
import { UserCircleIcon } from '@heroicons/react/outline';
import { useState } from 'react';
import AuthDropDown from './AuthDropDown';

const AuthButton = () => {
  const [isOpen, setOpen] = useState(false);
  return (
    <div className="w-full flex mt-16  justify-end">
      <div onClick={() => setOpen(true)}>
        <UserCircleIcon className="h-8 text-gray-300  hover:text-white" />
      </div>
      <AuthDropDown isOpen={isOpen} setOpen={(prev: any) => setOpen(!prev)} />
    </div>
  );
};

export default AuthButton;
