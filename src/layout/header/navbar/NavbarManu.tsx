'use client';
import { useState } from 'react';
import NavbarManuItem from './NavbarManuItem';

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
    <ul className="flex justify-start font-extralight space-x-3 text-white">
      <NavbarManuItem
        href={isMobile ? './store?target=product' : './store?target=category'}
        title="فروشگاه"
        active
      />
      {/* {isMobile && <NavbarManuItem title="دسته بندی" />} */}
      {/* <NavbarManuItem title="گروه" /> */}
      {/* {!isMobile && <NavbarManuItem title="محصولات" />} */}
    </ul>
  );
};

export default NavbarManu;
