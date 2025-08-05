'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { LuShoppingBag } from 'react-icons/lu';
import { VscLayers } from 'react-icons/vsc';
import { GrHomeRounded } from 'react-icons/gr';
import NavbarManuItem from './NavbarManuItem';
import MegaManu from './megaManu/MegaManu';
import UserLocation from '@/components/pages/userLocation/UserLocation';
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
    <div className="relative flex lg:flex-row-reverse items-center w-full overflow-visible ">
      <div className="flex justify-start py-3">
        <UserLocation />
      </div>
      <div className="w-full  items-center justify-start lg:gap-x-8 text-md lg:font-medium hidden lg:flex">
        <div className="w-12/12 flex items-center relative !z-40 gap-x-8 ">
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
