import MultiSelectFilterProduct from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SelectFilterProduct from './SelectFilter';
import SortFilterProduct from './SortFilter';
import MultiRangeSlider from './multiRangeSlider/DoublePriceRangeSlider';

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
      <SelectFilterProduct mainTitle="رنگ" />
      <PriceFilter  />
    </form>
  );
};

export default FilterProductSection;
