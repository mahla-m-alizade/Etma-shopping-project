import NavbarShoppingCardItem from './ShoppingCardItem';

const ShoppingCardContent = ({ isDrawer }) => {
  return (
    <div
      className={`flex flex-col items-end content-between h-full min-w-full gap-y-10  ${
        isDrawer ? 'text-white' : 'text-black'
      }`}
    >
      <div className="w-full">
        <NavbarShoppingCardItem />
        <NavbarShoppingCardItem />
      </div>
      <div className="text-center w-full">
        <div className="flex flex-row justify-between">
          <p>جمع کل:</p>
          <p>1200 تومان</p>
        </div>
        <button
          className={`bg-transparent  font-semibold py-2 px-4 border hover:border-transparent rounded mt-4 ${
            isDrawer
              ? 'border-white hover:text-black hover:bg-white'
              : 'border-black hover:text-white hover:bg-black'
          }`}
        >
          تسویه حساب
        </button>
      </div>
    </div>
  );
};

export default ShoppingCardContent;
