import Drawer from '@/components/common/Drawer';
import SearchResultContent from './SearchResultContent';

const SearchDrawer = ({ isOpen, handleOpen }) => {
  return (
    <Drawer
      title="نتایج جستجو"
      handleOpen={handleOpen}
      isOpen={isOpen}
    >
      <SearchResultContent isDrawer />
    </Drawer>
  );
};

export default SearchDrawer;
