const BoxLoader = ({ size = 'default', width, height }) => {
  const sizes = {
    full: 'h-full w-full',
    item: 'h-72 w-full',
    list: 'h-32 w-52',
    text: 'h-6 w-32',
    imgList: 'h-52 w-full',
    smTitle: 'h-14 w-24',
    xsTitle: 'h-14 w-12',
    default: 'h-14'
  };

  const customStyles = `${height ? height : ''} ${width ? width : ''}`;

  return (
    <div
      className={`animate-pulse bg-gray-200 rounded ${sizes[size]} ${customStyles}`}
    ></div>
  );
};

export default BoxLoader;
