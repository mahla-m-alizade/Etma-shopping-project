import { useEffect } from 'react';

const ColorFilter = ({
  selectedItems,
  handleItems,
  items,
  hasDefault,
  title,
  className = ''
}) => {
  const hexToTailwindColor = {
    '#FFFFFF': 'bg-white',
    '#000000': 'bg-black',
    '#FF0000': 'bg-red-400',
    '#FFFF00': 'bg-amber-400'
  };

  useEffect(() => {
    if (hasDefault && items.length > 0) {
      handleItems({ title, id: items[0].ID });
    }
  }, [hasDefault, items, title]);

  return (
    <div className={className || 'flex gap-2 flex-row'}>
      <span className="mr-3 text-gray-600 font-medium text-sm">{title}</span>
      <div className="flex flex-row gap-2">
        {items.map(({ Memo, ID }) => {
          const tailwindValueColor = hexToTailwindColor[Memo] || 'bg-gray-200';
          return (
            <div
              className={`border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none ${tailwindValueColor} ${
                selectedItems?.includes(ID) ? 'border-3 border-gray-950' : ''
              }`}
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
