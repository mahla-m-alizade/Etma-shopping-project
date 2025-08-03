import SingleCardSeller from './SingleCardSeller';

const BestSeller = ({ main, bestSeller, sellers }) => {
  return (
    <div className="w-full md:w-3/12 mt-10">
      <div className="hidden lg:block fix top-5">
        <SingleCardSeller main={main} seller={bestSeller} sellers={sellers} />
      </div>
    </div>
  );
};

export default BestSeller;
