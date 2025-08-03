import CardIcon from '@/components/base/icons/CartIcon';

const CardCount = ({ count }) => {
  return (
    <div className="relative w-full">
      <CardIcon />
      {count > 0 && (
        <div className="absolute flex justify-center items-center -bottom-2 -right-2 bg-red-600  rounded-md w-5 h-5 shadow-transparent">
          <h6 className="text-white text-[0.65rem] font-bold px-2 pt-1">
            {count}
          </h6>
        </div>
      )}
    </div>
  );
};

export default CardCount;
