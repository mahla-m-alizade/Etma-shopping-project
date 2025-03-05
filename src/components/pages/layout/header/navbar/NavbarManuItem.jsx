'use client';

import Link from 'next/link';
// import { usePathname } from 'next/navigation';

const NavbarManuItem = ({ title, href, active }) => {

  // const Pathname = usePathname()

  // if( Pathname === href ){
  //   active
  // }


  return (
    <Link
      href={href}
      className={`px-2 text-xs md:text-md hover:text-white hover:px-2 border-white-100 h-10 flex items-center ${active ? 'text-white border-b-2' : 'text-gray-300'
        }`}
    >
      {title}
    </Link>
  );
};

export default NavbarManuItem;
