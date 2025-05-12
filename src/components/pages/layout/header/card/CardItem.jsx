import { amountFormatter } from '@/utils/utils';
import Image from 'next/image';
import { useState } from 'react';
import { HiMinus, HiOutlineTrash } from 'react-icons/hi';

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
        <div>
          <p className="text-sm font-medium text-gray-900">{itemTitle}</p>
          <p className="text-sm text-gray-500">
            {amountFormatter(priceItem)} تومان
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {count == 1 ? (
          <button
            onClick={() => handleCountChange(count - 1)}
            className="p-1 text-gray-500 hover:text-gray-700"
          >
            <HiOutlineTrash className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={() => handleCountChange(count - 1)}
            className="p-1 text-gray-500 hover:text-gray-700"
          >
            <HiMinus className="w-5 h-5" />
          </button>
        )}
        <span className="text-sm font-medium">{count}</span>
        <button
          onClick={() => handleCountChange(count + 1)}
          className="p-1 text-gray-500 hover:text-gray-700"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default NavbarCardItem;
