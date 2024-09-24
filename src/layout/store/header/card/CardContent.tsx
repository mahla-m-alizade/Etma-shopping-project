import NavbarCardItem from './CardItem';

const CardContent = () => {
  return (
    <div
      className={`flex flex-col items-end  h-full min-w-full gap-y-10 p-10`}
    >
      <div className="w-full">
        <NavbarCardItem />
        <NavbarCardItem />
      </div>
      <div className="text-center w-full">
        <div className="flex flex-row justify-between">
          <p>جمع کل:</p>
          <p>1200 تومان</p>
        </div>
        <button
          className={`bg-transparent  font-semibold py-2 px-4 border hover:border-transparent rounded mt-4 `}
        >
          تسویه حساب
        </button>
      </div>
    </div>
  );
};

export default CardContent;
