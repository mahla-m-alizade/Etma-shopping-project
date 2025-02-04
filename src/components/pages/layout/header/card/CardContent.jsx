import { amountFormatter } from '@/utils/utils';
import NavbarCardItem from './CardItem';

const CardContent = () => {
  return (
    <div className={`flex flex-col items-start h-auto min-w-full   gap-y-10`}>
      <div className="w-full gap-y-4 divide-y divide-gray-100">
        <NavbarCardItem />
        <NavbarCardItem />
        <NavbarCardItem />
        <NavbarCardItem />
      </div>
      <div className="text-center w-full">
        <div className="flex flex-row justify-between text-gray-800">
          <p>جمع کل:</p>
          <p>{`${amountFormatter(1200)} تومان`}</p>
        </div>
        <button
          className={`bg-transparent font-semibold py-2 px-4 border border-gray-500 hover:border-transparent rounded mt-4 text-gray-800`}
        >
          تسویه حساب
        </button>
      </div>
    </div>
  );
};

export default CardContent;
