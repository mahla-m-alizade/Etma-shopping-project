import NavbarShoppingCardItem from './ShoppingCardItem';

const ShoppingCardContent = () => {
  return (
    <div className="flex flex-col items-end content-between h-full min-w-full gap-y-10">
      <div className="w-full">
        <NavbarShoppingCardItem />
        <NavbarShoppingCardItem />
      </div>
      <div className="text-center w-full">
        <div className="flex flex-row justify-between text-black">
          <p>جمع کل:</p>
          <p>1200 تومان</p>
        </div>
        <button className="bg-transparent hover:bg-cyan-500 text-cyan-700 font-semibold hover:text-white py-2 px-4 border border-cyan-500 hover:border-transparent rounded mt-4">
          تسویه حساب
        </button>
      </div>
    </div>
  );
};

export default ShoppingCardContent;
