const BoxLoader = ({ size, className }) => {
  const sizes = {
    full: 'h-full w-full',
    item: 'h-72 w-full',
    list: 'h-32 w-52',
    text: 'h-6 w-52',
    slider: 'h-28 w-full',
    filterList: 'h-96 w-full',
    imgList: 'h-52 w-full',
    imgListitem: 'h-44 w-full',
    smimgListitem: 'h-36 w-36',
    baseText: 'h-6 w-44',
    smTitle: 'h-6 w-24',
    xsTitle: 'h-6 w-12',
    // default: 'h-14'
  };

  return (
    <div
      className={`animate-pulse h bg-gray-200 rounded ${sizes[size]} ${className || ''} `}
    ></div>
  );
};

export default BoxLoader;
