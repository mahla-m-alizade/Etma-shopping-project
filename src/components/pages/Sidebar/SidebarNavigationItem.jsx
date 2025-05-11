import Link from 'next/link';
import { HiChevronDown } from 'react-icons/hi';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function SidebarNavigationItem({
  item,
  index,
  pathname,
  openMenus,
  setOpenMenus
}) {
  const isActive = pathname === item.href;
  const hasSubMenu = item.subMenu && item.subMenu.length > 0;

  if (hasSubMenu) {
    return (
      <div>
        <button
          onClick={() =>
            setOpenMenus((prev) => ({ ...prev, [index]: !prev[index] }))
          }
          className={classNames(
            isActive ? 'bg-gray-200 text-primary' : 'hover:bg-gray-100',
            'group flex w-full items-center justify-between gap-x-6 rounded-md p-2 text-sm font-semibold leading-6 text-black'
          )}
        >
          <div className="flex gap-x-4">
            <item.icon
              className="h-6 w-6 shrink-0 text-primary"
              aria-hidden="true"
            />
            {item.name}
          </div>
          <HiChevronDown
            className={`${openMenus[index] ? 'rotate-180' : ''} h-5 w-5 transition-transform duration-200`}
          />
        </button>
        {openMenus[index] && (
          <ul className="mt-1 space-y-1 pr-7">
            {item.subMenu.map((subItem, subIndex) => {
              const isSubActive = pathname === subItem.href;
              return (
                <li key={subIndex}>
                  <Link
                    href={subItem.href}
                    className={classNames(
                      isSubActive
                        ? 'bg-gray-300 text-primary'
                        : 'text-gray-400 hover:text-primary',
                      'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-600'
                    )}
                  >
                    <subItem.icon
                      className="h-6 w-6 shrink-0 text-gray-600"
                      aria-hidden="true"
                    />
                    {subItem.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={classNames(
        isActive
          ? 'border-r-4 border-blue-950 bg-gray-100'
          : 'hover:bg-gray-100',
        'group flex gap-x-3 rounded-l-md p-2 text-sm font-semibold leading-6 text-black'
      )}
    >
      <item.icon
        className="h-6 w-6 shrink-0 text-gray-800"
        aria-hidden="true"
      />
      {item.name}
    </Link>
  );
}
