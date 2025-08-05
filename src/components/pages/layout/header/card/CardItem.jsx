import { amountFormatter } from '@/utils/utils';
import Image from 'next/image';
import { useState } from 'react';
import { HiMinus, HiOutlineTrash, HiPlus } from 'react-icons/hi';

const NavbarCardItem = ({
  src,
  itemTitle,
  priceItem,
  count: initialCount,
  onDelete,
  id
}) => {
  const [count, setCount] = useState(initialCount);

  const handleCountChange = async (newCount) => {
    if (newCount < 1) {
      onDelete();
      return;
    }
    setCount(newCount);
  };

  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-200">
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16">
          <Image
            src={src}
            alt={itemTitle}
            fill
            className="object-cover rounded-lg"
          />
        </div>
        <div className="flex flex-col gap-y-1">
          <p className="text-sm font-medium text-gray-900">{itemTitle}</p>
          <p className="text-sm text-gray-500">
            {amountFormatter(priceItem)} تومان
          </p>
        </div>
      </div>
      <div className="flex justify-center items-center gap-2 bg-primary text-white px-2 py-1 rounded-md">
        {count == 1 ? (
          <button
            onClick={() => handleCountChange(count - 1)}
            className="p-1 text-white"
          >
            <HiOutlineTrash size={18} />
          </button>
        ) : (
          <button
            onClick={() => handleCountChange(count - 1)}
            className="p-1 text-white"
          >
            <HiMinus size={18} />
          </button>
        )}
        <span className="text-sm font-medium">{count}</span>
        <button
          onClick={() => handleCountChange(count + 1)}
          className="p-1 text-white"
        >
          <HiPlus size={18} />
        </button>
      </div>
    </div>
  );
};

export default NavbarCardItem;
