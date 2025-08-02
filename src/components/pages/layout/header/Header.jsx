<<<<<<< HEAD
=======
'use client';
>>>>>>> cc2f1a1 (first commit-first branch)
import AuthButton from './auth/AuthButton';
import NavbarBrand from './Brand';
import Card from './card/Card';
import NavbarManu from './navbar/NavbarManu';
import Search from './search/Search';
<<<<<<< HEAD

const Header = () => {
  return (
    <div className="w-12/12 py-4 border-b-2 shadow-sm">
      <div className="w-12/12 px-4 md:px-8 mx-auto flex items-center justify-between z-50 h-18 md:h-18">
        <div className="flex w-10/12 md:w-9/12 gap-x-4 items-center">
          <div className="flex justify-center">
            <NavbarBrand />
          </div>
          <div className="md:w-7/12 w-8/12 flex justify-self-start">
            <Search />
          </div>
        </div>
        <div className="md:w-3/12 md:flex-1 flex items-center justify-around lg:justify-end lg:gap-x-4 ">
          <div>
            <AuthButton />
          </div>
          <div>
            <Card />
          </div>
        </div>
      </div>
      <div className="w-11/12 mx-auto flex items-center justify-between md:h-18 mt-4">
        <NavbarManu />
      </div>
    </div>
=======
import Bell from './bell/Bell';
import { useEffect, useState, useRef } from 'react';

const Header = () => {
  const [hideBottom, setHideBottom] = useState(false);
  const lastScrollY = useRef(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      if (currentScrollY < 50) {
        setHideBottom(false);
      } else if (diff > 4) {
        setHideBottom(true);
      } else if (diff < -1) {
        setHideBottom(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [window.scrollY]);

  return (
    <>
      <div className="sticky top-0 z-[10000] bg-white w-12/12 py-0 mb-4 sm:mb-0 sm:py-4 border-b-2 shadow-sm">
        <div className="w-12/12 px-4 md:px-8 mx-auto flex items-center justify-between z-[10000] h-18 md:h-18">
          <div className="flex w-full lg:w-9/12 pl-2 gap-x-4 items-center">
            <div className="flex justify-center">
              <NavbarBrand />
            </div>
            <div className="lg:w-7/12 w-full flex justify-self-start">
              <Search />
            </div>
          </div>
          <div className="md:w-6/12 md:flex-1 flex items-center justify-around lg:justify-end lg:gap-x-4 ">
            <div>
              <Bell />
            </div>
            <div>
              <AuthButton />
            </div>
            <div>
              <Card />
            </div>
          </div>
        </div>

        <div
          className={`duration-200 ${hideBottom ? '-mt-4 opacity-0 h-0' : ' '} w-11/12 mx-auto flex bg-white z-[10000] items-center justify-between md:h-18 mt-4 relative `}
        >
          <NavbarManu />
        </div>
      </div>
    </>
>>>>>>> cc2f1a1 (first commit-first branch)
  );
};

export default Header;
