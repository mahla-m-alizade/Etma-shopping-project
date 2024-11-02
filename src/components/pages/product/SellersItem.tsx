import SingleCardSeller from './SingleCardSeller';
import SingleTableSeller from './SingleTableSeller';

const SellersItem = ({ seller, index }: any) => {
  console.log(index);
  return (
    <div>
      <div className="md:hidden">
        <SingleCardSeller
          seller={seller}
          title={index === 0 ? 'فروشنده برتر' : 'فروشنده'}
        />
      </div>
      <div className="hidden md:block">
        <SingleTableSeller seller={seller} />
      </div>
    </div>
  );
};

export default SellersItem;
