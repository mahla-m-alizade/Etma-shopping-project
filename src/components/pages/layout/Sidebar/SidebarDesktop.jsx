import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild
} from '@headlessui/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HiChevronDown, HiOutlineCog, HiOutlineX } from 'react-icons/hi';

function SidebarDesktop({
  sidebarOpen,
  setSidebarOpen,
  pathname,
  navigation,
  teams
}) {
  const [openMenus, setOpenMenus] = useState({});

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
  }

  const renderNavigationItem = (item, index) => {
    const isActive = pathname === item.href;
    const hasSubMenu = item.subMenu && item.subMenu.length > 0;

    if (hasSubMenu) {
      return (
        <div>
          <button
            onClick={() =>
              setOpenMenus((prev) => ({
                ...prev,
                [index]: !prev[index]
              }))
            }
            // {/* //مدیریت تصاویر */}

            className={classNames(
              isActive ? 'bg-gray-200 text-primary' : ' hover:t',
              'group flex w-full items-center justify-between gap-x-6 rounded-md p-2 text-sm font-semibold leading-6 text-black'
            )}
          >
            <div className="flex gap-x-4">
              <item.icon
                aria-hidden="true"
                className={classNames(
                  item.current
                    ? 'text-primary'
                    : `text-primary ${isActive ? 'group-hover:text-white' : 'group-hover:text-primary'}`,
                  'h-6 w-6 shrink-0 '
                )}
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
                        'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-600 hover:text-primary ' //گروه ها در مدیریت تصاویر
                      )}
                    >
                      <subItem.icon
                        aria-hidden="true"
                        className={classNames(
                          subItem.current ? 'text-primary' : `text-gray-600 `,
                          'h-6 w-6 shrink-0'
                        )}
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
            : ' hover:bg-gray-100',
          'group flex gap-x-3 rounded-l-md p-2 text-sm font-semibold leading-6 hover:bg-gray-100 text-black'
        )}
      >
        <item.icon
          aria-hidden="true"
          className={classNames('h-6 w-6 shrink-0 text-gray-800')}
        />
        {item.name}
      </Link>
    );
  };

  return (
    <>
      <Dialog
        open={sidebarOpen}
        onClose={setSidebarOpen}
        className="relative z-50 lg:hidden inset-y-0 left-0 "
      >
        <DialogBackdrop
          transition
          className="fixed inset-0  inset-y-0 left-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
        />
        <div className="fixed  inset-0 flex inset-y-0 left-0">
          <DialogPanel
            transition
            className="relative flex w-full max-w-md flex-1 transform transition duration-300 ease-in-out data-[closed]:-translate-x-full"
          >
            <TransitionChild>
              <div className="absolute left-0 top-0 flex w-16 justify-center pt-5 duration-300 ease-in-out data-[closed]:opacity-0">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="-m-2.5 p-2.5"
                >
                  <HiOutlineX
                    aria-hidden="true"
                    className="h-6 w-6  text-white"
                  />
                </button>
              </div>
            </TransitionChild>
            {/* Sidebar component, swap this element with another sidebar if you like-----------------------------------------------------سایدبار موبایل---------------------------------------------------------- */}
            <div className="flex flex-col grow gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-4">
              {/* Logo Section */}
              {/* <div className="flex flex-col gap-4 items-center justify-center shrink-0 bg-gray-400 py-6 mt-14 rounded-md ">
                <Link href="/" className="cursor-pointer ">
                  <Image
                    alt="Your Company"
                    width={100}
                    height={100}
                    src="/images/logo/logo.png"
                    className="h-12 w-auto"
                  />
                </Link>
                <p className="text-gray-800 font-normal text-sm">
                  سامانه جامع فروشگاهی اتما
                </p>
              </div> */}

              {/* Navigation */}
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  {/* Main Navigation Items */}
                  <li>
                    <ul role="list" className="-mx-2 space-y-1">
                      {navigation.map((item, index) => (
                        <li key={index}>{renderNavigationItem(item, index)}</li>
                      ))}
                    </ul>
                  </li>
                  {/* Team Section */}
                  <li>
                    <div className="text-xs font-semibold leading-6 text-gray-400">
                      تیم ما
                    </div>
                    <ul role="list" className="-mx-2 mt-2 space-y-1">
                      {teams.map((team, index) => (
                        <li key={index}>
                          <Link
                            href={team.href}
                            className={classNames(
                              team.current
                                ? 'bg-gray-50 text-primary'
                                : 'text-gray-400 hover:text-gray-700 bg-red-900', ///ایتم فروشگاه - موبایل
                              'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 '
                            )}
                          >
                            <span
                              className={classNames(
                                team.current
                                  ? 'border-indigo-600 text-indigo-600'
                                  : 'border-gray-200 text-gray-400 group-hover:border-indigo-600 group-hover:text-indigo-600',
                                'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium text-red-950'
                              )}
                            >
                              {team.initial}
                            </span>
                            <span className="truncate bg-red-900">
                              {team.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  {/* Settings */}
                  <li className="mt-auto ">
                    <Link
                      href="/dashboard/settings"
                      className={`group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-black hover:bg-gray-50 hover:text-indigo-600 `}
                    >
                      <HiOutlineCog
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-indigo-600"
                      />
                      تنظیمات
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
      {/* -----------------------------------------------------------------------------------------------------------لپ تاب ----------------------------------------------- */}
      {/* Static sidebar for desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col min-h-full">
        {/* Sidebar component, swap this element with another sidebar if you like */}
        <div className="py-10 flex grow flex-col gap-y-5 overflow-y-auto border border-gray-200  px-6 pb-4">
          {/* <div className="flex flex-col gap-4 text-white shrink-0 items-center justify-center bg-gray-400 py-6 rounded-md">
            <Link href="/" className="cursor-pointer ">
              <Image
                alt="Your Company"
                width={50}
                height={50}
                src="/images/logo/logo.png"
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-gray-800 font-normal text-sm">
              سامانه جامع فروشگاهی اتما
            </p>
          </div> */}
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-8">
              <li className="mt-8">
                <ul role="list" className="-mx-1 space-y-6">
                  {navigation.map((item, index) => (
                    <li key={index}>{renderNavigationItem(item, index)}</li>
                  ))}
                </ul>
              </li>
              <li>
                <div className="text-xs font-semibold leading-6 text-gray-800">
                  پنل ها
                </div>
                <ul role="list" className="-mx-2 mt-2 space-y-1">
                  {teams.map((team, index) => (
                    <li key={index}>
                      <Link
                        href={team.href}
                        className={classNames(
                          team.current
                            ? 'text-lg'
                            : 'text-base hover:bg-gray-200',
                          'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-black'
                        )}
                      >
                        <span
                          className={classNames(
                            team.current
                              ? 'border-indigo-900 text-primary'
                              : 'border-gray-300 text-gray-600 group-hover:border-indigo-300 group-hover:text-primary',
                            'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.9rem] font-medium '
                          )}
                        >
                          {team.initial}
                        </span>
                        <span className="truncate">{team.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="mt-auto mb-5">
                <Link
                  href="/dashboard/settings"
                  className={`group -mx-2 flex gap-x-3 rounded-l-md p-2 text-sm font-semibold leading-6 text-black hover:bg-gray-200  ${pathname === '/dashboard/settings' ? 'border-r-4 border-blue-950' : ''}`}
                >
                  <HiOutlineCog
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-gray-800 group-hover:bg-gray-200"
                  />
                  تنظیمات
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}

export default SidebarDesktop;
