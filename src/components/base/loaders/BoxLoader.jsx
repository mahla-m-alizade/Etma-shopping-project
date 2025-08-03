import { title } from 'process';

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
    smImgListitem: 'h-36 w-36',
    baseText: 'h-6 w-44',
    smTitle: 'h-6 w-24',
    xsTitle: 'h-6 w-12',
    title: 'h-6 w-56',
    bestseller: 'h-4 w-8/12 md:w-80'
  };

  return (
    <div
      className={`animate-pulse bg-gray-300 rounded ${size ? sizes[size] : ''} ${className || ''}`}
    ></div>
  );
};

export default BoxLoader;
