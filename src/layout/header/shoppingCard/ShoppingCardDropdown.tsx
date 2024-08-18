import ShoppingCardContent from "./shoppingCardContent";

const ShoppingCardDropdown = () => {
  return (
    <div
      id="mega-menu-dropdown"
      className="absolute z-10 top-[6.5rem] left-48 w-2/12 text-sm border border-gray-100 shadow-lg bg-white px-5 py-3 min-h-60 hidden lg:block"
    >
      <ShoppingCardContent />
    </div>
  );
};

export default ShoppingCardDropdown;
