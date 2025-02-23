'use client';
import { useEffect, useState } from 'react';
import NavbarManuItem from './NavbarManuItem';
import MegaManu from './megaManu/MegaManu';

const NavbarManu = () => {
  const [isMobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )
    );
  }, []);

  return (
    <div className=" hidden sm:block w-full">
      <div className="flex  font-medium gap-2 lg:gap-4 mx-auto text-white justify-center">
        <NavbarManuItem href="/category/product" title="فروشگاه" active />
        <MegaManu />
        <NavbarManuItem href="/category" title="گروه" active={false} />
      </div>
    </div>
  );
};

export default NavbarManu;
