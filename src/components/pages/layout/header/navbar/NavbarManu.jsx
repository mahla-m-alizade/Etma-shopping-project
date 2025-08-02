'use client';

import { usePathname } from 'next/navigation';
<<<<<<< HEAD
import { useEffect, useState } from 'react';
=======
import { useEffect, useState, useRef } from 'react';
>>>>>>> cc2f1a1 (first commit-first branch)
import { LuShoppingBag } from 'react-icons/lu';
import { VscLayers } from 'react-icons/vsc';
import { GrHomeRounded } from 'react-icons/gr';
import NavbarManuItem from './NavbarManuItem';
import MegaManu from './megaManu/MegaManu';

const NavbarManu = () => {
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMobile(
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )
    );
  }, []);

  return (
<<<<<<< HEAD
    <div className="hidden md:block w-full xl:w-9/12">
      <div className="w-full flex items-center justify-start lg:gap-x-8 text-md lg:font-medium">
        <div className="w-12/12 flex items-center gap-x-8">
=======
    <div className="relative hidden md:block w-full xl:w-9/12 overflow-visible">
      <div className="w-full flex items-center justify-start lg:gap-x-8 text-md lg:font-medium">
        <div className="w-12/12 flex items-center relative z-[9999] gap-x-8 ">
>>>>>>> cc2f1a1 (first commit-first branch)
          <MegaManu />
          <div aria-hidden="true" className="h-6 w-[1px] bg-gray-300" />
          <NavbarManuItem
            href="/"
            title="صفحه اصلی"
            icon={
              <GrHomeRounded
                size={18}
                className="text-lg hover:text-gray-700"
              />
            }
            active={pathname === '/'}
            className="text-gray-500"
          />
          <NavbarManuItem
            href="/category"
            title="ویترین "
            icon={<VscLayers size={18} className="text-lg " />}
            active={pathname === '/category'}
            className="text-gray-500"
          />
          <NavbarManuItem
            href="/category/product"
            title="فروشگاه"
            icon={<LuShoppingBag size={18} className="text-lg" />}
            active={pathname === '/category/product'}
            className="text-gray-500"
          />
        </div>
      </div>
    </div>
  );
};

export default NavbarManu;
