import SingleCardSeller from './SingleCardSeller';

const BestSeller = ({ bestSeller }: any) => {
  return (
    <div className="w-full md:w-3/12">
      {bestSeller && (
        <div className="hidden md:block sticky top-5">
          <SingleCardSeller seller={bestSeller} />
        </div>
      )}
    </div>
  );
};

export default BestSeller;
