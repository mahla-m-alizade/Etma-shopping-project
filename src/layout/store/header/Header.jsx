import appConfig from '@/config/appConfig';
import AuthButton from './auth/AuthButton';
import NavbarBrand from './Brand';
import Card from './card/Card';
import NavbarManu from './navbar/NavbarManu';
import Search from './search/Search';

const Header = () => {
  return (
    <div
      className={`${appConfig.colors.background} px-auto px-4 xl:px-32 shadow-md`}
    >
      <div className="flex items-center justify-between w-full z-50 h-20 md:h-24 md:h-18 ">
        <div className="w-4/12 max-lg:w-5/12 flex flex-row gap-16 max-sm:w-1/12">
          <NavbarBrand />
          <NavbarManu />
        </div>
        <div className="w-6/12 max-lg:w-4/12 max-sm:w-8/12">
          <Search />
        </div>
        <div className="flex w-1/12 items-center">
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
