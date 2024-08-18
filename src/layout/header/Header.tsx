import AuthButton from './AuthButton';
import NavbarBrand from './Brand';
import NavbarManu from './navbar/NavbarManu';
import NavbarSearchBox from './SearchBox';
import ShoppingCard from './shoppingCard/ShoppingCard';

const Header = () => {
  return (
    <div className="bg-cyan-800 px-auto px-4 lg:px-32 shadow-md">
      <div className="flex items-center justify-between w-full z-50 h-20 lg:h-24 lg:h-18 gap-3 lg:gap-9">
        <div className="w-1/12 lg:w-2/12 flex flex-row gap-16">
          <NavbarBrand />
          <NavbarManu />
        </div>
        <div className="w-1/12">
        </div>
        <div className="w-full lg:w-5/12">
          <NavbarSearchBox />
        </div>
        <div className="lg:flex lg:flex-row lg:w-2/12 gap-4">
          <div className="hidden lg:block lg:w-6/12">
            <AuthButton />
          </div>
          <div className="lg:w-2/12">
            <ShoppingCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
