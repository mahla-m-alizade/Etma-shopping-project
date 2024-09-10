import MultiSelectFilterProduct from './MultiSelectFilter';
import PriceFilter from './PriceFilter';
import SelectFilterProduct from './SelectFilter';
import SortFilterProduct from './SortFilter';

const FilterProductDialog = () => {
  return (
    <div className="relative z-40 lg:hidden" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black bg-opacity-25"
        aria-hidden="true"
      ></div>
      <div className="fixed inset-0 z-40 flex">
        <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl">
          <form className="mt-4 border-t border-gray-200">
            <SortFilterProduct />
            <FilterColorProducts />
            <MultiSelectFilterProduct
              mainTItle="رنگ"
              selectedItems={['red']}
              items={[{ title: 'قرمز', key: 'red', id: '1' }]}
              onChange={() => {}}
            />
            <MultiSelectFilterProduct
              mainTItle="رنگ"
              selectedItems={['red']}
              items={[
                { title: 'قرمز', key: 'red', id: '1' },
                { title: 'قرمز', key: 'red', id: '2' },
                { title: 'قرمز', key: 'red', id: '3' },
                { title: 'قرمز', key: 'red', id: '4' }
              ]}
              onChange={() => {}}
            />
            <SelectFilterProduct mainTitle="رنگ" />
            <PriceFilter />
          </form>
        </div>
      </div>
    </div>
  );
};

export default FilterProductDialog;
