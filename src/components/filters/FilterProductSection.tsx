import MultiSelectFilterProduct from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SelectFilterProduct from './SelectFilter';
import SortFilterProduct from './SortFilter';

const FilterProductSection = () => {
  return (
    <form className="hidden lg:block">
      <SortFilterProduct />
      <MultiSelectFilterProduct
        key="color"
        mainTitle="سایز"
        selectedItems={['red']}
        items={[{ title: 'قرمز', key: 'red', id: '1' }]}
        onChange={() => {}}
      />
      <MultiSelectFilterProduct
        key="color"
        mainTitle="رنگ"
        selectedItems={['red']}
        items={[{ title: 'قرمز', key: 'red', id: '1' }]}
        onChange={() => {}}
      />
      <SelectFilterProduct mainTitle="فقط محصولات موجود" />
      <PriceFilter />
    </form>
  );
};

export default FilterProductSection;