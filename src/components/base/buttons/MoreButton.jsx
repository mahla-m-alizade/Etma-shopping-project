import { Button } from 'node_modules/@headlessui/react/dist/index';
import { FiChevronLeft } from 'react-icons/fi';

function MoreButton({ linkTofunc }) {
  return (
    <Button
      onClick={() => linkTofunc()}
      className="inline-flex items-center gap-1 whitespace-nowrap text-secondary text-xs sm:text-sm px-2 py-3"
    >
      <span className="flex items-center gap-1">
        مشاهده همه
        <FiChevronLeft className="text-sm" />
      </span>
    </Button>
  );
}

export default MoreButton;
