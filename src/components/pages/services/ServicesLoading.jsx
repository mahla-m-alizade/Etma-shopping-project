import BoxLoader from '@/components/base/loaders/BoxLoader';

const ServicesLoading = ({ length }) => {
  return [...Array(length)].map((_, index) => (
    <div
      className="relative group gap-x-3  w-full h-full flex flex-col rounded-xl "
      key={index}
    >
      <div className="h-full flex flex-col justify-center">
        <BoxLoader className="w-32 h-32" key={index} />
      </div>
    </div>
  ));
};

export default ServicesLoading;
