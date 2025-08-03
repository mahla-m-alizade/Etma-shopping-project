import { Button } from 'node_modules/@headlessui/react/dist/index';
import { FiChevronLeft } from 'react-icons/fi';

function MoreButton({ linkTofunc }) {
  return (
    <Button
      onClick={() => linkTofunc()}
      className="inline-flex items-center gap-1 whitespace-nowrap text-secondary p-0 "
    >
      <span className="flex items-center  gap-0.5">
        <p className="  text-xs font-bold">مشاهده همه</p>
        <FiChevronLeft className="text-sm font-bold" />
      </span>
    </Button>
  );
}

export default MoreButton;
