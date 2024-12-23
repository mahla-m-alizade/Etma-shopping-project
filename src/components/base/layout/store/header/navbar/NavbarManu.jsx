'use client';
import { useEffect, useState } from 'react';
import NavbarManuItem from './NavbarManuItem';
import MegaManu from './megaManu/MegaManu';

const NavbarManu = () => {
  const [isMobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      ),
    );
  }, []);

  return (
    <div className="flex justify-start font-medium gap-4 text-white max-sm:hidden">
      <NavbarManuItem href="/category/product" title="فروشگاه" active />
      <MegaManu />
      <NavbarManuItem href="/category" title="گروه" active={false} />
    </div>
  );
};

export default NavbarManu;
