import Link from 'next/link';

const FilterItemMobile = () => {
  return (
    <div
      className="absolute right-[-100px] z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none"
      role="menu"
      aria-orientation="vertical"
      aria-labelledby="menu-button"
      tabIndex={-1}
    >
      <div className="py-1" role="none">
        <Link
          href="#"
          className="block px-4 py-2 text-sm font-medium text-gray-900 text-right"
          role="menuitem"
          tabIndex={-1}
          id="menu-item-0"
        >
          محبوب ترین
        </Link>
        <Link
          href="#"
          className="block px-4 py-2 text-sm text-gray-500 text-right"
          role="menuitem"
          tabIndex={-1}
          id="menu-item-2"
        ></Link>
        <Link
          href="#"
          className="block px-4 py-2 text-sm text-gray-500 text-right"
          role="menuitem"
          tabIndex={-1}
          id="menu-item-3"
        >
          کم به زیاد
        </Link>
        <Link
          href="#"
          className="block px-4 py-2 text-sm text-gray-500 text-right"
          role="menuitem"
          tabIndex={-1}
          id="menu-item-4"
        >
          زیاد به کم
        </Link>
      </div>
    </div>
  );
};

export default FilterItemMobile;
