import SingleCardSeller from './SingleCardSeller';
import SingleTableSeller from './SingleTableSeller';

const SellersItem = ({ seller, index }: any) => {
  console.log(index);
  return (
    <div className="mb-4 lg:mb-none">
      <div className="lg:hidden">
        <SingleCardSeller
          seller={seller}
          title={index === 0 ? 'فروشنده برتر' : 'فروشنده'}
        />
      </div>
      <div className="hidden lg:block">
        <SingleTableSeller seller={seller} />
      </div>
    </div>
  );
};

export default SellersItem;
