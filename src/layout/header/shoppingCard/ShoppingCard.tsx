import ShoppingCardIcon from '@/assets/icons/CartIcon';
import ShoppingCardCount from './ShoppingCardCount';

const ShoppingCard = () => {
  return (
    <div className="w-full">
      <div className="lg:p-3">
        <div className="flex h-0 justify-center">
          <div className="relative top-9">
            <div className="flex flex-row cursor-pointer truncate p-2 rounded">
              <div></div>
              <div className="flex items-center space-x-3 w-full">
                <div slot="icon" className="relative">
                  <ShoppingCardCount />
                  <ShoppingCardIcon />
                </div>
                {/* <div className="mt-2">
                  <p className="text-white text-sm">سبد خرید</p>
                </div> */}
              </div>
            </div>
            {/* <NavbarShoppingCardItem />
            <NavbarShoppingCardItem />
            <NavbarShoppingCardItem /> */}
            {/* <div className="p-4 justify-center flex">
              <button
                className="text-base  undefined  hover:scale-110 focus:outline-none flex justify-center px-4 py-2 rounded font-bold cursor-pointer 
hover:bg-teal-700 hover:text-teal-100 
bg-teal-100 
text-teal-700 
border duration-200 ease-in-out 
border-teal-600 transition"
              >
                Checkout $36.66
              </button>
            </div> */}
          </div>
        </div>
        <div className="h-32"></div>
      </div>
    </div>
  );
};

export default ShoppingCard;
