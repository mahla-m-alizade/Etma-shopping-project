import MoreModal from '@/components/base/modal/MoreModal';
import CirculeImg from '@/components/pages/categoryCircules/CirculeImg';
import { Button } from '@material-tailwind/react';

const LoginModal = ({ open, setOpen, data }) => {
  return (
    <MoreModal title="خدمات اتما" open={open} setOpen={setOpen}>
      <div className=" grid grid-cols-3 lg:grid-cols-6  relative w-full  justify-start m-auto gap-1 mt-5">
        {data.map((cat) => (
          <div
            key={cat.id || cat.title}
            className="flex flex-col flex-wrap justify-start items-center mb-4"
          >
            <Button
              variant="text"
              ripple={false}
              className="bg-inherit border-none flex flex-col justify-start m-0 p-0 items-center"
              onClick={() => {
                window.open(`/category/${cat.id}`, '_blank');
              }}
            >
              {!!cat.iconLink && <CirculeImg src={cat.iconLink} />}
              <p className="text-xs  text-neutral-700 mt-1 text-center px-3 lg:px-4">
                {cat.title}
              </p>
            </Button>
          </div>
        ))}
      </div>
    </MoreModal>
  );
};

export default LoginModal;
