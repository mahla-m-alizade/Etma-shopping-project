import { useEffect } from 'react';

const ColorFilter = ({
  selectedItems,
  handleItems,
  items,
  hasDefault,
  title
}: any) => {
  const hexToTailwindColor: any = {
    '#FFFFFF': 'bg-white',
    '#000000': 'bg-black',
    '#FF0000': 'bg-red-600',
    '#FFFF00': 'bg-amber-400'
  };

  useEffect(() => {
    if (hasDefault) {
      handleItems({ title, id: items[0].ID });
    }
  }, []);

  return (
    <div className="flex gap-2 flex-col">
      <span className="mr-3 text-gray-600 font-medium text-sm">{title}</span>
      <div className="flex flex-row gap-2">
        {items.map(({ Memo, ID }: any) => {
          const tailwindValueColor = hexToTailwindColor[Memo];
          return (
            <div
              className={`border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none ${tailwindValueColor} ${selectedItems?.includes(ID) && 'border-3 border-gray-950'}`}
              onClick={() => handleItems({ title, id: ID })}
              key={ID}
            ></div>
          );
        })}
      </div>
    </div>
  );
};

export default ColorFilter;
