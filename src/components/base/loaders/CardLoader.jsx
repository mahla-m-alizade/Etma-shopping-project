
import BoxLoader from './BoxLoader';

const CardLoader = ({ length }) => {
  const getSize = () => {
    if (window.innerWidth > 640) {
      return 'imgListitem';
    } else {
      return 'smimgListitem';
    }
  };

  return [...Array(length)].map((_, index) => (
    <div
      key={index}
      className="group sm:h-80  border-b border-r border-gray-200 p-2 py-6 relative flex flex-row sm:flex-col  hover:shadow-2xl gap-6"

    >
      <BoxLoader size={getSize()} />
      <div className="mt-8 space-y-2">
        <BoxLoader size="baseText" />
        <BoxLoader size="smTitle" />
      </div>
    </div>
  ));
};

export default CardLoader;

