import Sidebar from '@/components/base/layout/dashboard/Sidebar/index';
import Drawer from './Drawer';

const SidebarDrawer = ({ isDrawerOpen, handleIsDrawerOpen }) => {
  return (
    <Drawer
      open={isDrawerOpen}
      // onClose={closeDrawer}
      placement="right"
      className="bg-transparent md:hidden"
      overlayProps={{
        className: 'md:hidden z-[9999]'
      }}
    >
      <Sidebar
        sidebarOpen={isDrawerOpen}
        handleIsDrawerOpen={handleIsDrawerOpen}
      />
    </Drawer>
  );
};

export default SidebarDrawer;
