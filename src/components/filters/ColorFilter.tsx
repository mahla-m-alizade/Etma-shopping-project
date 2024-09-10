const ColorFilter = ({ title, items }) => {
  debugger;
  const hexToTailwindColor = {
    '#FFFFFF': 'bg-white',
    '#000000': 'bg-black',
    '#FF0000': 'bg-red-600',
    '#FFFF00': 'bg-amber-400'
  };

  return (
    <div className="flex gap-2">
      {title && <span className="mr-3 text-gray-600">{title}</span>}
      {items.map(({ Memo }: any) => {
        const tailwindValueColor = hexToTailwindColor[Memo];
        return (
          <button
            className={`border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none ${tailwindValueColor}`}
          ></button>
        );
      })}
    </div>
  );
};

export default ColorFilter;
