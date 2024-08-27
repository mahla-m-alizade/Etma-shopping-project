const ColorFilter = () => {
  return (
    <div className="flex gap-2">
      <span className="mr-3 text-gray-600">رنگ</span>
      <button className="border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none"></button>
      <button className="border-2 border-gray-300 ml-1 bg-gray-700 rounded-full w-6 h-6 focus:outline-none"></button>
      <button className="border-2 border-gray-300 ml-1 bg-red-500 rounded-full w-6 h-6 focus:outline-none"></button>
    </div>
  );
};

export default ColorFilter;
