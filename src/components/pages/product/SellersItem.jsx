import SingleCardSeller from './SingleCardSeller';
import SingleTableSeller from './SingleTableSeller';

const SellersItem = ({ main, seller, index }) => {
  return (
    <div>
      <div className="lg:hidden">
        <SingleCardSeller
          seller={seller}
          title={index === 0 ? 'فروشنده برتر' : 'فروشنده'}
        />
      </div>
      <div className="divide-y divide-gray-300 hidden lg:block">
        <SingleTableSeller main={main} seller={seller} index={index} />
      </div>
    </div>
  );
};

export default SellersItem;
