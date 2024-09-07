import MultiSelectFilterProduct from './MultiSelectFilterProduct';
import SelectFilterProduct from './SelectFilterProduct';
import SortFilterProduct from './SortFilterProduct';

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
    </form>
  );
};

export default FilterProductSection;
