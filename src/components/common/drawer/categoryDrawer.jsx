import Drawer from "./Drawer";

const CategoryDrawer = ({ open, onClose }) => {
  return (
    <Drawer
      placement="bottom"
      open={open}
      onClose={onClose}
      className={`bg-white fixed ${open ? '!h-fit !max-h-fit block bottom-20 p-4 rounded-t-xl shadow-lg' : ''} absolute`}
      overlayProps={{
        className: 'custom-height'
      }}
    >
      <CategoryDrawer />
    </Drawer>
  );
};

export default CategoryDrawer;
