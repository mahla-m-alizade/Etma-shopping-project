import BoxLoader from '@/components/base/loaders/BoxLoader';
import SingleCardSeller from './SingleCardSeller';

const BestSeller = ({ bestSeller, loading }) => {
  return (
    <div className="w-full md:w-3/12 mt-10">
      {
        loading ? <BoxLoader width='item' variant='item' /> :
          (bestSeller && (
            <div className="hidden md:block fix top-5">
              <SingleCardSeller seller={bestSeller} />
            </div>
          ))
      }
    </div>
  );
};

export default BestSeller;
