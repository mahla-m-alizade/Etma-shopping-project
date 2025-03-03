import AuthButton from './auth/AuthButton';
import NavbarBrand from './Brand';
import Card from './card/Card';
import NavbarManu from './navbar/NavbarManu';
import Search from './search/Search';

const Header = () => {
  return (
    <div className="bg-primary  px-2 xl:px-32 shadow-md">
      <div className="flex items-center  justify-between w-full z-50 h-20 md:h-18">
        <div className="sm:w-4/12 flex justify-center">
          <div className="w-full flex flex-row justify-between">
            <NavbarBrand />
            <NavbarManu />
          </div>
        </div>
        <div className="w-6/12 sm:w-5/12 flex justify-center">
          <Search />
        </div>
        <div className="sm:w-2/12 flex  items-center justify-center">
          <div>
            <AuthButton />
          </div>
          <div >
            <Card />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
