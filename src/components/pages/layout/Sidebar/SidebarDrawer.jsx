import Sidebar from '@/components/pages/layout/Sidebar/index';
import Drawer from '../../../base/drawer/Drawer';

const SidebarDrawer = ({ isDrawerOpen, handleIsDrawerOpen }) => {
  return (
    <Drawer
      open={isDrawerOpen}
      // onClose={closeDrawer}
    >
      <Sidebar
        sidebarOpen={isDrawerOpen}
        handleIsDrawerOpen={handleIsDrawerOpen}
      />
    </Drawer>
  );
};

export default SidebarDrawer;
