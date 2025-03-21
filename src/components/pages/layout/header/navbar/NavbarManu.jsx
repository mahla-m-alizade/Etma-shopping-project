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
    <div className="hidden sm:block w-full">
      <div className="flex text-md font-medium gap-2 lg:gap-4 mx-auto 2xl:mx-20 text-white justify-center 2xl:justify-around">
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
