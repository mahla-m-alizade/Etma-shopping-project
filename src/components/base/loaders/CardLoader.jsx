import BoxLoader from './BoxLoader';

const CardLoader = ({ length }) => {
  const getSize = () => {
    if (window.innerWidth > 645) {
      return 'imgListitem';
    } else {
      return 'smImgListitem';
    }
  };

  return [...Array(length)].map((_, index) => (
    <div
      key={index}
      className="group sm:h-80  border-b  md:border-r border-gray-200 p-2 py-6 relative flex  sm:flex-col  hover:shadow-2xl gap-6"
    >
      <BoxLoader size={getSize()} />
      <div className="flex flex-col mt-auto mb-2 gap-y-10">
        <BoxLoader size="baseText" />
        <BoxLoader size="smTitle" />
      </div>
    </div>
  ));
};

export default CardLoader;
