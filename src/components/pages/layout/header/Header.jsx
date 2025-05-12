import AuthButton from './auth/AuthButton';
import NavbarBrand from './Brand';
import Card from './card/Card';
import NavbarManu from './navbar/NavbarManu';
import Search from './search/Search';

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
  );
};

export default Header;
