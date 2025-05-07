import AuthButton from './auth/AuthButton';
import NavbarBrand from './Brand';
import Card from './card/Card';
import NavbarManu from './navbar/NavbarManu';
import Search from './search/Search';

const Header = () => {
  return (
    <div className="w-12/12 py-4 border-b border-4 border-gray-200 shadow-b shadow-gray-200 shadow-md">
      <div className="w-11/12 mx-auto flex items-center justify-between z-50 h-18 md:h-18">
        <div className="md:w-2/12 flex justify-center">
          <div className="w-full flex flex-row justify-between">
            <NavbarBrand />
          </div>
        </div>
        <div className="w-6/12 md:w-7/12 flex justify-self-start">
          <Search />
        </div>
        <div className="md:flex-1 flex items-center justify-around lg:justify-end lg:gap-x-4 ">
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
  );
};

export default Header;
