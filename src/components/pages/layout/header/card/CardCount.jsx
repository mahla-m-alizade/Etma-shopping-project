import CardIcon from '@/components/base/icons/CartIcon';

const CardCount = ({ count }) => {
  return (
    <div className="relative w-full">
      <CardIcon />
      {count > 0 && (
        <div className="absolute -top-3 -right-2 bg-red-600 text-white text-xs font-bold rounded-full px-1.5 py-0.5">
          {count}
        </div>
      )}
    </div>
  );
};

export default CardCount;
