import MultiSelectFilterProduct from './MultiSelectFilterProduct';
import SortFilterProduct from './SortFilterProduct';

const FilterProductSection = () => {
  return (
    <form className="hidden lg:block">
      <SortFilterProduct />
      <MultiSelectFilterProduct
        key="color"
        mainTitle="مرتب بر اساس:"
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
    </form>
  );
};

export default FilterProductSection;
