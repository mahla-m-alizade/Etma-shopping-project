'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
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
    <div className="hidden sm:block w-full xl:w-9/12">
      <div className="w-full flex items-center justify-around lg:justify-center lg:gap-x-8   mx-auto  text-md  lg:font-medium  text-white ">
        <NavbarManuItem
          href="/category/product"
          title="فروشگاه"
          active={pathname === '/category/product'}
        />

        <NavbarManuItem
          href="/category"
          title="گروه"
          active={pathname === '/category'}
        />
        <MegaManu />
      </div>
    </div>
  );
};

export default NavbarManu;
