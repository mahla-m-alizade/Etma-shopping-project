'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { FiShoppingCart } from 'react-icons/fi';
import { FaLayerGroup } from "react-icons/fa6";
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
    <div className="hidden md:block w-full xl:w-9/12">
      <div className="w-full flex items-center justify-around lg:justify-start lg:gap-x-8 text-md lg:font-medium">
        <div className="flex items-center gap-x-8">
          <MegaManu />
          <NavbarManuItem
            href="/"
            title="صفحه اصلی"
            icon={<FaHome className="text-lg hover:text-red-500" />}
            active={pathname === '/'}
            className="text-gray-800"
          />
          <NavbarManuItem
            href="/category/product"
            title="فروشگاه"
            icon={<FiShoppingCart className="text-lg" />}
            active={pathname === '/category/product'}
            className="text-gray-600"
          />
          <NavbarManuItem
            href="/category"
            title="فروش ویژه"
            icon={<FaLayerGroup className="text-lg" />}
            active={pathname === '/category'}
            className="text-gray-600"
          />
        </div>
      </div>
    </div>
  );
};

export default NavbarManu;
