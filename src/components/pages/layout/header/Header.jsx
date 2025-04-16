import AuthButton from './auth/AuthButton';
import NavbarBrand from './Brand';
import Card from './card/Card';
import NavbarManu from './navbar/NavbarManu';
import Search from './search/Search';

const Header = () => {
  return (
    <div className="bg-primary w-12/12">
      <div className="w-11/12 mx-auto flex items-center  justify-between  z-50 h-20 md:h-18">
        <div className="md:w-4/12 flex justify-center">
          <div className="w-full flex flex-row justify-between">
            <NavbarBrand />
            <NavbarManu />
          </div>
        </div>
        <div className="w-6/12 md:w-5/12 flex justify-center">
          <Search />
        </div>
        <div className="md:w-2/12 flex  items-center justify-around lg:justify-center lg:gap-x-4 ">
          <div>
            <AuthButton />
          </div>
          <div>
            <Card />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
