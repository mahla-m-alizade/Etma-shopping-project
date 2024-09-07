import MultiSelectFilterProduct from './MultiSelectFilterProduct';
import SortFilterProduct from './SortFilterProduct';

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
            <MultiSelectFilterProduct
              mainTItle="رنگ"
              selectedItems={['red']}
              items={[{ title: 'قرمز', key: 'red', id: '1' }]}
              onChange={() => {}}
            />
            <MultiSelectFilterProduct
              mainTItle="رنگ"
              selectedItems={['red']}
              items={[{ title: 'قرمز', key: 'red', id: '1' }]}
              onChange={() => {}}
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default FilterProductDialog;
