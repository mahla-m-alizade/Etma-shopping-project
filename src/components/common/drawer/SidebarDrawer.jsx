import Sidebar from '@/components/base/layout/dashboard/Sidebar/index';
import Drawer from './Drawer';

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
