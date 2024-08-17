'use client';
import { useState } from 'react';
import NavbarManuItem from './NavbarManuItem';
import MegaManu from './megaManu/MegaManu';

const NavbarManu = () => {
  const [isMobile] = useState(false);
  // useEffect(() => {
  //   setMobile(
  //     /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
  //       navigator.userAgent,
  //     ),
  //   );
  // }, []);

  return (
    <div className="flex justify-start font-medium grid-4 text-white">
      <NavbarManuItem
        href={isMobile ? './store?target=product' : './store?target=category'}
        title="فروشگاه"
        active
      />
      <MegaManu />
      <NavbarManuItem
        href={isMobile ? './store?target=product' : './store?target=category'}
        title="گروه"
        active
      />
    </div>
  );
};

export default NavbarManu;
