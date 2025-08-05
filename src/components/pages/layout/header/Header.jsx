'use client';
import AuthButton from './auth/AuthButton';
import NavbarBrand from './Brand';
import Card from './card/Card';
import NavbarManu from './navbar/NavbarManu';
import Search from './search/Search';
import Bell from './bell/Bell';
import TopHeader from './topHeader/TopHeader';
import { useEffect, useState, useRef } from 'react';

const Header = () => {
  const [hideBottom, setHideBottom] = useState(false);
  const lastScrollY = useRef(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      if (currentScrollY < 100) {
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
  }, []);

  return (
    <>
      <div className="flex ">
        <TopHeader />
      </div>
      <div className="sticky px-4 top-0 z-40 bg-white w-12/12 py-0 border-b-2 shadow-sm">
        <div className="  mx-auto flex items-center justify-between  container-4xl-w  z-[10000] h-16 md:h-16">
          <div className="flex w-full  pl-2 gap-x-4 items-center">
            <div className=" lg:flex hidden  justify-center">
              <NavbarBrand />
            </div>
            <div className="w-full lg:w-[600px]  flex  justify-start">
              <Search />
            </div>
          </div>
          <div className=" md:flex-1 flex items-center justify-around lg:justify-end ">
            <div>
              <Bell />
            </div>
            <div>
              <AuthButton />
            </div>
            <div className="w-0 h-[24px] items-center border border-neutral-200 mx-3 hidden  lg:flex"></div>
            <div>
              <Card />
            </div>
          </div>
        </div>

        <div
          className={`overflow-hidden  fixed bottom-0 left-0 right-0 
        transition-[max-height,padding] duration-300 ease-in-out
        ${hideBottom ? 'max-h-0 py-0' : 'max-h-10 py-0'}   
          mx-auto flex bg-white z-40 items-center justify-between md:h-18  relative    container-4xl-w`}
        >
          <NavbarManu />
        </div>
      </div>
    </>
  );
};

export default Header;
