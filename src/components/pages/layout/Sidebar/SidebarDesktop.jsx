
import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    TransitionChild
} from '@headlessui/react';
import Image from 'next/image';
import { useEffect } from 'react';
import {
    HiOutlineCog,
    HiOutlineX
} from 'react-icons/hi';
import Link from 'next/link';

function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
}

function SidebarDesktop({ sidebarOpen, setSidebarOpen, pathname, navigation, teams }) {


    useEffect(() => {
        setSidebarOpen(false);
    }, [pathname]);



    return (
        <>
            <Dialog
                open={sidebarOpen}
                onClose={setSidebarOpen}
                className="relative z-50 lg:hidden inset-y-0 left-0 "
            >
                <DialogBackdrop
                    transition
                    className="fixed inset-0  inset-y-0 left-0   bg-gray-900/80 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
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
                        {/* Sidebar component, swap this element with another sidebar if you like */}
                        <div className="flex flex-col grow gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-4">
                            {/* Logo Section */}
                            <div className="flex flex-col gap-y-4 items-center justify-center h-32 shrink-0 pt-8">
                                <Link href="/" className="cursor-pointer">
                                    <Image
                                        alt="Your Company"
                                        width={100}
                                        height={100}
                                        src="/images/logo/logo.png"
                                        className="h-12 w-auto"
                                    />
                                </Link>
                                <p className="text-white text-sm">سامانه جامع فروشگاهی اتما</p>
                            </div>

                            {/* Navigation */}
                            <nav className="flex flex-1 flex-col">
                                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                                    {/* Main Navigation Items */}
                                    <li>
                                        <ul role="list" className="-mx-2 space-y-1">
                                            {navigation.map((item, index) => {
                                                const isActive = pathname === item.href;
                                                return (
                                                    <li key={index}>
                                                        <Link
                                                            href={item.href}
                                                            className={classNames(
                                                                isActive
                                                                    ? 'bg-gray-50 text-primary'
                                                                    : 'text-gray-400 hover:text-white',
                                                                'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                                            )}
                                                        >
                                                            <item.icon
                                                                aria-hidden="true"
                                                                className={classNames(
                                                                    item.current
                                                                        ? 'text-primary'
                                                                        : `text-gray-400 ${isActive ? 'group-hover:text-primary' : ' group-hover:text-white'}`, 'h-6 w-6 shrink-0'
                                                                )}
                                                            />
                                                            {item.name}
                                                        </Link>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </li>

                                    {/* Team Section */}
                                    <li>
                                        <div className="text-xs font-semibold leading-6 text-gray-400">تیم ما</div>
                                        <ul role="list" className="-mx-2 mt-2 space-y-1">
                                            {teams.map((team, index) => (
                                                <li key={index}>
                                                    <Link
                                                        href={team.href}
                                                        className={classNames(
                                                            team.current
                                                                ? 'bg-gray-50 text-primary'
                                                                : 'text-gray-400 hover:text-white',
                                                            'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                                        )}
                                                    >
                                                        <span
                                                            className={classNames(
                                                                team.current
                                                                    ? 'border-indigo-600 text-indigo-600'
                                                                    : 'border-gray-200 text-gray-400 group-hover:border-indigo-600 group-hover:text-indigo-600',
                                                                'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium'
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

                                    {/* Settings */}
                                    <li className="mt-auto">
                                        <Link
                                            href="/dashboard/settings"
                                            className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-400 hover:bg-gray-50 hover:text-indigo-600"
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
            {/* Static sidebar for desktop */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col min-h-full">
                {/* Sidebar component, swap this element with another sidebar if you like */}
                <div className="py-10 flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-gray-900 px-6 pb-4">
                    <div className="flex h-16 flex-col gap-4 text-white shrink-0 items-center justify-center mb-8 mt-4">
                        <Link href="/" className="cursor-pointer">
                            <Image
                                alt="Your Company"
                                width={50}
                                height={50}
                                src="/images/logo/logo.png"
                                className="h-14 w-auto"
                            />
                        </Link>
                        <p className="text-white text-sm">سامانه جامع فروشگاهی اتما</p>
                    </div>
                    <nav className="flex flex-1 flex-col">
                        <ul role="list" className="flex flex-1 flex-col gap-y-7">
                            <li>
                                <ul role="list" className="-mx-2 space-y-1">

                                    {navigation.map((item, index) => {
                                        const isActive = pathname === item.href;
                                        return (
                                            <li key={index}>
                                                <Link
                                                    href={item.href}
                                                    className={classNames(
                                                        isActive
                                                            ? 'bg-gray-50 text-primary'
                                                            : 'text-gray-400 hover:text-white',
                                                        'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                                    )}
                                                >
                                                    <item.icon
                                                        aria-hidden="true"
                                                        className={classNames(
                                                            item.current
                                                                ? 'text-primary'
                                                                : `text-gray-400 ${isActive ? 'group-hover:text-primary' : ' group-hover:text-white'}`,
                                                            'h-6 w-6 shrink-0'
                                                        )}
                                                    />
                                                    {item.name}
                                                </Link>
                                            </li>
                                        )

                                    }
                                    )}
                                </ul>
                            </li>
                            <li>
                                <div className="text-xs font-semibold leading-6 text-gray-400">
                                    پنل ها
                                </div>
                                <ul role="list" className="-mx-2 mt-2 space-y-1">
                                    {teams.map((team, index) => (
                                        <li key={index}>
                                            <Link
                                                href={team.href}
                                                className={classNames(
                                                    team.current
                                                        ? 'bg-gray-50 text-primary'
                                                        : 'text-gray-400 hover:text-white',
                                                    'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                                                )}
                                            >
                                                <span
                                                    className={classNames(
                                                        team.current
                                                            ? 'border-indigo-600 text-primary'
                                                            : 'border-gray-200 text-gray-400 group-hover:border-indigo-600 group-hover:text-primary',
                                                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium'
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
                            <li className="mt-auto">
                                <Link
                                    href="/dashboard/settings"
                                    className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-400 hover:text-white"
                                >
                                    <HiOutlineCog
                                        aria-hidden="true"
                                        className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-white"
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
