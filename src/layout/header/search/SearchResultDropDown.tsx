import Modal from '@/components/common/Modal';
import SearchResultContent from './SearchResultContent';

const SearchResultDropDown = ({ isOpen, handleOpen }) => {
  return (
    isOpen && (
      <Modal handleOpen={handleOpen}>
        <div
          id="mega-menu-dropdown"
          className={`absolute top-[6.5rem] w-[43rem] text-sm border border-gray-100 shadow-lg bg-white px-5 py-3 min-h-40 hidden lg:block lg:max-h-60 overflow-y-scroll ${
            isOpen && 'z-50'
          }`}
        >
          <SearchResultContent isDrawer={false} />
        </div>
      </Modal>
    )
  );
};

export default SearchResultDropDown;
