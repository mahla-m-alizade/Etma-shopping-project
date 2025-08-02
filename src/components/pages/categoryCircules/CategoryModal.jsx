import MoreModal from '@/components/base/modal/MoreModal';
import CirculeImg from '@/components/pages/categoryCircules/CirculeImg';
import { Button } from '@material-tailwind/react';

const LoginModal = ({ open, setOpen, data }) => {
  return (
    <MoreModal titleCenter="خدمات اتما" open={open} setOpen={setOpen}>
      <div className=" flex flex-wrap relative  w-full  justify-center p-auto m-auto gap-1 lg:gap-2">
        {data.map((cat) => (
          <div
            key={cat.id || cat.title}
            className="flex flex-col flex-wrap w-[150px] md:w-[220px] justify-start items-center"
          >
            <Button
              variant="text"
              ripple={false}
              className="bg-inherit border-none flex flex-col justify-start items-center"
              onClick={() => {
                window.open(`/category/${cat.id}`, '_blank');
              }}
            >
              {!!cat.iconLink && <CirculeImg src={cat.iconLink} />}
              <p className="text-xs  sm:text-2xl text-caption-strong text-neutral-700 mt-1 text-center px-3 lg:px-4">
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
