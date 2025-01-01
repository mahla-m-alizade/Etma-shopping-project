import SingleCardSeller from './SingleCardSeller';

const BestSeller = ({ bestSeller }) => {
  return (
    <div className="w-full md:w-3/12 mt-10">
      {bestSeller && (
        <div className="hidden md:block fix top-5">
          <SingleCardSeller seller={bestSeller} />
        </div>
      )}
    </div>
  );
};

export default BestSeller;
