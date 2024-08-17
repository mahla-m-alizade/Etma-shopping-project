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
    <ul className="flex justify-start font-medium space-x-3 text-white">
      {/* <NavbarManuItem
        href={isMobile ? './store?target=product' : './store?target=category'}
        title="فروشگاه"
        active
      /> */}
      <MegaManu />
    </ul>
  );
};

export default NavbarManu;
